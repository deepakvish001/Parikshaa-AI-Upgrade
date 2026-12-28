import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import type { Extension } from "@codemirror/state";
import { tags } from "@lezer/highlight";
import { webFileKind } from "@parikshaa/core/web";

/** What a page's own languages have and a program's has not: tags, attributes, CSS properties. In Learn's code colours, both themes. */
const page = syntaxHighlighting(
  HighlightStyle.define([
    { tag: tags.tagName, color: "var(--code-kw)" },
    { tag: tags.attributeName, color: "var(--code-fn)" },
    { tag: [tags.attributeValue, tags.color], color: "var(--code-str)" },
    { tag: [tags.unit, tags.number], color: "var(--code-num)" },
    { tag: [tags.className, tags.labelName, tags.constant(tags.className)], color: "var(--code-ty)" },
    { tag: [tags.angleBracket, tags.documentMeta, tags.processingInstruction], color: "var(--ink-3)" },
  ]),
);

/** HTML (with the CSS and JS inside it), CSS, TypeScript and JSX; undefined where CodeEditor knows the language itself. */
export function modeOf(path: string): Extension | undefined {
  const kind = webFileKind(path);
  if (kind === "css") return [css(), page];
  if (kind === "html" || kind === "svg") return [html({ autoCloseTags: true }), page];
  if (kind === "ts" || kind === "tsx" || kind === "jsx") return [javascript({ typescript: kind !== "jsx", jsx: kind !== "ts" }), page];
  return undefined;
}
export const languageOf = (path: string): string => (["js", "json", "jsx", "ts", "tsx"].includes(webFileKind(path)) ? "javascript" : "text");
