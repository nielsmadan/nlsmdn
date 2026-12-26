import type { RemarkPlugin } from "@astrojs/markdown-remark";
import { isSafeUrl } from "./isSafeUrl";

type MdastNode = {
  type: string;
  value?: string;
  url?: string;
  title?: string | null;
  children?: MdastNode[];
  data?: Record<string, unknown>;
};

export type GlossaryLink = {
  start: number;
  end: number;
  href: string;
  title?: string;
};

const SKIP_PARENTS = new Set([
  "code",
  "inlineCode",
  "html",
  "link",
  "linkReference",
  "definition",
  "image",
]);

const GLOSSARY_START = /\[([^[\]\n]+)\]\{/g;

const normalizePart = (before: string, value: string) => {
  const part = value.replace(/\s+/g, " ");
  return !before || before.endsWith(" ") ? part.trimStart() : part;
};

const readDefinition = (
  children: MdastNode[],
  index: number,
  offset: number,
) => {
  const links: GlossaryLink[] = [];
  let text = "";

  for (let i = index; i < children.length; i++) {
    const child = children[i];
    if (child.type === "link" && child.children) {
      if (child.children.some((part) => part.type !== "text")) return null;
      const part = normalizePart(
        text,
        child.children.map((node) => node.value).join(""),
      );
      text += part;
      const label = part.trim();
      if (label && child.url && isSafeUrl(child.url)) {
        const end = text.trimEnd().length;
        links.push({
          start: end - label.length,
          end,
          href: child.url,
          ...(child.title && { title: child.title }),
        });
      }
      continue;
    }

    if (child.type !== "text" || child.value === undefined) return null;
    const start = i === index ? offset : 0;
    const match = /^([^{}]*)(\}|$)/.exec(child.value.slice(start));
    if (!match) return null;
    text += normalizePart(text, match[1]);
    if (match[2]) {
      return {
        text: text.trimEnd(),
        links,
        endIndex: i,
        endOffset: start + match[0].length,
      };
    }
  }
  return null;
};

const readGlossary = (children: MdastNode[], index: number, offset: number) => {
  const value = children[index].value?.slice(offset) ?? "";
  for (const match of value.matchAll(GLOSSARY_START)) {
    const [opening, term] = match;
    if (!term.trim()) continue;
    const start = offset + match.index;
    const definition = readDefinition(children, index, start + opening.length);
    if (!definition?.text) continue;

    return {
      start,
      endIndex: definition.endIndex,
      endOffset: definition.endOffset,
      node: {
        type: "glossaryTerm",
        data: {
          hName: "span",
          hProperties: {
            className: ["glossary-term"],
            tabIndex: 0,
            role: "button",
            "aria-expanded": "false",
            "data-glossary": definition.text,
            ...(definition.links.length && {
              "data-glossary-links": JSON.stringify(definition.links),
            }),
          },
        },
        children: [{ type: "text", value: term }],
      },
    };
  }
  return null;
};

const transformNode = (node: MdastNode): void => {
  if (!node.children || SKIP_PARENTS.has(node.type)) return;

  const nextChildren: MdastNode[] = [];
  let index = 0;
  let offset = 0;

  while (index < node.children.length) {
    const child = node.children[index];
    if (child.type !== "text" || child.value === undefined) {
      transformNode(child);
      nextChildren.push(child);
      index++;
      continue;
    }

    const glossary = readGlossary(node.children, index, offset);
    if (!glossary) {
      if (offset === 0) nextChildren.push(child);
      else if (offset < child.value.length) {
        nextChildren.push({ type: "text", value: child.value.slice(offset) });
      }
      index++;
      offset = 0;
      continue;
    }

    if (glossary.start > offset) {
      nextChildren.push({
        type: "text",
        value: child.value.slice(offset, glossary.start),
      });
    }
    nextChildren.push(glossary.node);
    index = glossary.endIndex;
    offset = glossary.endOffset;
  }

  node.children = nextChildren;
};

export const remarkGlossary: RemarkPlugin = () => (tree) => {
  transformNode(tree as MdastNode);
};
