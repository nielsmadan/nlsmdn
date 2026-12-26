import { describe, expect, test } from "bun:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { remarkGlossary } from "./remarkGlossary";

const render = async (markdown: string) => {
  const processor = await createMarkdownProcessor({
    syntaxHighlight: false,
    remarkPlugins: [remarkGlossary],
  });
  const { code } = await processor.render(markdown);
  return code;
};

describe("remarkGlossary", () => {
  test("converts inline [term]{definition} into a glossary span", async () => {
    const html = await render(
      "The first [steward]{A long-lived agent that owns one project.} took over.",
    );
    expect(html).toBe(
      '<p>The first <span class="glossary-term" tabindex="0" role="button" aria-expanded="false" data-glossary="A long-lived agent that owns one project.">steward</span> took over.</p>',
    );
  });

  test("handles multiple terms in one paragraph", async () => {
    const html = await render(
      "A [steward]{Project owner.} spawns a [spore]{Task-scoped worker.}.",
    );
    expect(html).toContain('data-glossary="Project owner.">steward</span>');
    expect(html).toContain('data-glossary="Task-scoped worker.">spore</span>');
  });

  test("normalizes line wraps inside definitions", async () => {
    const html = await render(
      "Meet the [steward]{A long-lived agent\n  that owns one project.}.",
    );
    expect(html).toContain(
      'data-glossary="A long-lived agent that owns one project.">steward</span>',
    );
  });

  test("works inside emphasis and strong formatting", async () => {
    const html = await render("**[steward]{Project owner.}**");
    expect(html).toBe(
      '<p><strong><span class="glossary-term" tabindex="0" role="button" aria-expanded="false" data-glossary="Project owner.">steward</span></strong></p>',
    );
  });

  test("escapes quotes and ampersands in definitions", async () => {
    const html = await render('[steward]{Owns "one" project & checks a < b.}');
    expect(html).toBe(
      '<p><span class="glossary-term" tabindex="0" role="button" aria-expanded="false" data-glossary="Owns “one” project &#x26; checks a < b.">steward</span></p>',
    );
  });

  test("leaves inline code and fenced code blocks untouched", async () => {
    const html = await render(
      "Use `[steward]{not a tooltip}` in markdown.\n\n```\n[spore]{also literal}\n```",
    );
    expect(html).toContain("<code>[steward]{not a tooltip}</code>");
    expect(html).toContain("[spore]{also literal}");
    expect(html).not.toContain("glossary-term");
  });

  test("leaves regular links and terms inside links untouched", async () => {
    const html = await render(
      "Read [the docs](https://example.com) or [a [steward]{def} link](https://example.com).",
    );
    expect(html).toContain('<a href="https://example.com">the docs</a>');
    expect(html).not.toContain("glossary-term");
  });

  test("ignores empty terms or empty definitions", async () => {
    const html = await render("Keep []{empty term} and [empty def]{   }.");
    expect(html).toBe("<p>Keep []{empty term} and [empty def]{   }.</p>");
  });
});
