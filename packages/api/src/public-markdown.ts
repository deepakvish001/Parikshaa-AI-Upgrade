import { blocks, calloutOf, inlinePieces, linkHref } from "./content-markdown.js";

/**
 * Markdown as HTML for the pages the server writes itself (public-html.ts: the landing page and the blog): the same
 * reading as Learn's own renderer (content-markdown.ts keeps it alike), so a post looks alike in Learn and on the open
 * web.
 *
 * What an author writes never becomes HTML: every character of theirs goes through `escapeHtml`, every tag is one of
 * the few written here, and a link is drawn only to http(s) (`linkHref`). There is nothing left to sanitise after.
 */

export const escapeHtml = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function inlineHtml(text: string, depth = 0): string {
  if (depth > 8) return escapeHtml(text);
  let out = "";
  let at = 0;
  for (const piece of inlinePieces(text)) {
    out += escapeHtml(text.slice(at, piece.start));
    const raw = text.slice(piece.start, piece.end);
    if (piece.kind === "escape") out += escapeHtml(raw.slice(1));
    else if (piece.kind === "code") {
      const ticks = /^`+/.exec(raw)![0].length;
      out += `<code>${escapeHtml(raw.slice(ticks, -ticks).trim())}</code>`;
    } else if (piece.kind === "power") out += `${escapeHtml(text.slice(piece.start, piece.caret))}<sup>${escapeHtml(text.slice(piece.caret + 1, piece.end))}</sup>`;
    else if (piece.kind === "strong" || piece.kind === "em") out += `<${piece.kind}>${inlineHtml(piece.inner, depth + 1)}</${piece.kind}>`;
    else if (piece.kind === "link") {
      const href = linkHref(piece.href);
      out += href === null ? escapeHtml(piece.label) : `<a href="${escapeHtml(href)}" rel="noopener nofollow">${inlineHtml(piece.label, depth + 1)}</a>`;
    } else out += escapeHtml(raw);
    at = piece.end;
  }
  return out + escapeHtml(text.slice(at));
}

const CALLOUT_NAMES = { note: "Note", tip: "Tip", interview: "In an interview", warning: "Careful", summary: "In short", steps: "Steps" } as const;

/** The highest level of heading a text uses, 1 when it has none: a post that starts at `##` has its headings right below the title all the same. */
export const topLevel = (source: string): number => blocks(source).reduce((top, b) => (b.kind === "heading" ? Math.min(top ?? b.level, b.level) : top), null as number | null) ?? 1;

/** `heading`: the level a text's own `#` takes, below the page's title. */
export function markdownHtml(source: string, heading = 2, depth = 0): string {
  let out = "";
  for (const block of blocks(source)) {
    if (block.kind === "heading") {
      const level = Math.min(6, heading + block.level - 1);
      out += `<h${level}>${inlineHtml(block.text)}</h${level}>`;
    } else if (block.kind === "code") out += `<pre tabindex="0"><code>${escapeHtml(block.text)}</code></pre>`;
    else if (block.kind === "list") {
      const tag = block.ordered ? "ol" : "ul";
      out += `<${tag}>${block.items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")}</${tag}>`;
    } else if (block.kind === "quote") {
      const { kind, body } = calloutOf(block.text);
      const inner = depth >= 3 ? `<p>${inlineHtml(body.replace(/\n/g, " "))}</p>` : markdownHtml(body, heading, depth + 1);
      out += kind === null ? `<blockquote>${inner}</blockquote>` : `<aside class="call call-${kind}"><p class="call-t">${CALLOUT_NAMES[kind]}</p>${inner}</aside>`;
    } else if (block.kind === "rule") out += "<hr>";
    else if (block.kind === "table") {
      const cls = (k: number) => (block.cls[k] ? ` class="${block.cls[k]}"` : "");
      out += `<div class="tbl" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${block.head.map((h, k) => `<th scope="col"${cls(k)}>${inlineHtml(h)}</th>`).join("")}</tr></thead><tbody>${block.rows
        .map((r) => `<tr>${r.map((c, k) => `<td${cls(k)}>${inlineHtml(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody></table></div>`;
    } else if (block.kind === "paragraph") out += `<p>${inlineHtml(block.text)}</p>`;
  }
  return out;
}

/** A text's first words without its marks, for a search result's description. */
export function plainText(source: string, max: number): string {
  const s = markdownHtml(source)
    .replace(/<pre[\s\S]*?<\/pre>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}
