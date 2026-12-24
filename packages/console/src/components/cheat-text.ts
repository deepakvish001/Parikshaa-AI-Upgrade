import type { CheatSection } from "../learn-tools-api.ts";

/**
 * A cheat sheet's parts as staff type them, and back (lane G). A table: a line per row, cells split by ` | `, the
 * first line its columns (`\|` for a bar in a cell). A list: a line each. Questions: a line with the question, the
 * answer under it, a blank line between two. Text: Markdown, as it is.
 */
const lines = (text: string) => text.split("\n").map((l) => l.trim()).filter((l) => l !== "");
/** Bars at both ends, as Markdown writes a row, are not cells. */
const bare = (line: string) => (/^\|.+(?<!\\)\|$/.test(line) ? line.slice(1, -1) : line);
const cells = (line: string) => bare(line).split(/(?<!\\)\|/).map((c) => c.trim().replaceAll("\\|", "|"));
const row = (r: readonly string[]) => r.map((c) => c.replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ");

export function cheatText(section: CheatSection): string {
  switch (section.type) {
    case "table":
      return [section.columns, ...section.rows].map(row).join("\n");
    case "list":
      return section.items.join("\n");
    case "faq":
      return section.items.map((i) => `${i.q}\n${i.a}`).join("\n\n");
    case "text":
      return section.text;
  }
}

export function cheatFrom(type: CheatSection["type"], title: string, text: string): CheatSection {
  switch (type) {
    case "table": {
      const [columns = [], ...rows] = lines(text).map(cells);
      return { type, title, columns, rows };
    }
    case "list":
      return { type, title, items: lines(text) };
    case "faq":
      return {
        type,
        title,
        items: text.split(/\n\s*\n/).map((b) => b.trim()).filter((b) => b !== "").map((b) => {
          const [q = "", ...a] = b.split("\n");
          return { q: q.trim(), a: a.join("\n").trim() };
        }),
      };
    case "text":
      return { type, title, text };
  }
}
