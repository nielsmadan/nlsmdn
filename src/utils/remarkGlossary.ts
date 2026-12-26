import type { RemarkPlugin } from "@astrojs/markdown-remark";

type MdastNode = {
  type: string;
  value?: string;
  children?: MdastNode[];
  data?: Record<string, unknown>;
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

const GLOSSARY_PATTERN = /\[([^[\]\n]+)\]\{([^{}]+)\}/g;

const splitTextNode = (value: string): MdastNode[] | null => {
  GLOSSARY_PATTERN.lastIndex = 0;
  let match = GLOSSARY_PATTERN.exec(value);
  if (!match) return null;

  const nodes: MdastNode[] = [];
  let cursor = 0;

  while (match) {
    const [fullMatch, rawTerm, rawDefinition] = match;
    const term = rawTerm.trim();
    const definition = rawDefinition.replace(/\s+/g, " ").trim();

    if (term && definition) {
      if (match.index > cursor) {
        nodes.push({ type: "text", value: value.slice(cursor, match.index) });
      }
      nodes.push({
        type: "glossaryTerm",
        data: {
          hName: "span",
          hProperties: {
            className: ["glossary-term"],
            tabIndex: 0,
            role: "button",
            "aria-expanded": "false",
            "data-glossary": definition,
          },
        },
        children: [{ type: "text", value: rawTerm }],
      });
      cursor = match.index + fullMatch.length;
    }

    match = GLOSSARY_PATTERN.exec(value);
  }

  if (nodes.length === 0) return null;
  if (cursor < value.length) {
    nodes.push({ type: "text", value: value.slice(cursor) });
  }
  return nodes;
};

const transformNode = (node: MdastNode): void => {
  if (!node.children || SKIP_PARENTS.has(node.type)) return;

  const nextChildren: MdastNode[] = [];
  let changed = false;

  for (const child of node.children) {
    if (child.type === "text" && typeof child.value === "string") {
      const replacement = splitTextNode(child.value);
      if (replacement) {
        nextChildren.push(...replacement);
        changed = true;
        continue;
      }
    } else {
      transformNode(child);
    }
    nextChildren.push(child);
  }

  if (changed) {
    node.children = nextChildren;
  }
};

export const remarkGlossary: RemarkPlugin = () => (tree) => {
  transformNode(tree as MdastNode);
};
