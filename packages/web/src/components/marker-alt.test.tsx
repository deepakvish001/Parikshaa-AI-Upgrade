import { render } from "@testing-library/react";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { Markdown, type Embeds } from "@parikshaa/brand/markdown";
import { withMarkerAlt, type MarkerSources } from "@parikshaa/core/browser";

/**
 * Plan D8, D9: a reader without the player or the pictures gets each marker as its alt, escaped
 * (core withMarkerAlt), and draws it with the brand Markdown: the old practice and prep pages, the
 * console's previews. What it shows must be the alt, every character of it and no backslash more.
 */

const drawn = (md: string, embeds: Embeds = {}) => render(<Markdown source={md} embeds={embeds} />).container.querySelector(".markdown")!;

/** An alt alone in its paragraph, as a lesson or an editorial holds a dry run. */
const alone = (alt: string) => withMarkerAlt("[[visual:v]]", { visuals: [{ key: "v", alt }] }, "en");

/** What a reader sees of an element: its text, a power drawn as `^` and its power. */
function seen(el: Element): string {
  const copy = el.cloneNode(true) as Element;
  for (const sup of copy.querySelectorAll("sup")) sup.replaceWith(`^${sup.textContent}`);
  return copy.textContent ?? "";
}

/** An alt as the brand Markdown shows it: on one line, a power's `^(x)` as `^x` (its brackets are not drawn). */
const expected = (alt: string) => alt.replace(/\s+/g, " ").trim().replace(/(?<=\S)\^\((-?[\w.]+)\)/g, "^$1");

/** Every visual's and picture's alt in content/launch, in each language it has. */
function launchAlts(): string[] {
  const alts: string[] = [];
  const collect = (value: unknown): void => {
    if (Array.isArray(value)) value.forEach(collect);
    else if (typeof value === "object" && value !== null) {
      for (const [key, inner] of Object.entries(value)) {
        if ((key === "visuals" || key === "media") && Array.isArray(inner)) {
          for (const item of inner) {
            const alt: unknown = typeof item === "object" && item !== null ? (item as { alt?: unknown }).alt : undefined;
            if (typeof alt === "string") alts.push(alt);
            else if (typeof alt === "object" && alt !== null) for (const text of Object.values(alt)) if (typeof text === "string") alts.push(text);
          }
        }
        collect(inner);
      }
    }
  };
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile() && entry.name.endsWith(".json")) collect(JSON.parse(readFileSync(path, "utf8")));
    }
  };
  walk(join(__dirname, "../../../../content/launch"));
  return alts.filter((alt) => alt.trim() !== "");
}

describe("an alt in a marker's place, drawn by the brand Markdown", () => {
  it("shows the alt as written: brackets, !, _ and * included, no backslash (review of the 8 Dec seam)", () => {
    for (const alt of [
      "Calls ways(0, 0, 9) first!",
      "The top call ways(0, 0, 9) takes 3 of the 9 steps.",
      "Deleting the 5 stray letters shortens aaj_mess__ to aaj_ (length 4).",
      "Bill 1, 3*45 + 2*120 - 50: 3 starts a term; *45 makes it 135.",
      "In a+b*c the * gets round 1, a_b_c stays, #1 < #2 > #0 and |a| + |b| = 5.",
      "The \"\\\" line totals are 1, 11 and 3; C:\\data and a \\* stay as written.",
    ]) {
      const out = drawn(alone(alt));
      expect(out.innerHTML, alt).not.toMatch(/<(em|strong|code|a|img)\b/);
      expect(out.textContent, alt).toBe(alt);
    }
  });

  it("shows an alt in its place inside text, in a table cell (its pipes kept in the cell) and in a quote", () => {
    const sources: MarkerSources = { visuals: [{ key: "v", alt: "x_y (z)!" }], media: [{ key: "k", alt: "a | b_c" }] };
    const md = "See [[visual:v]] here.\n\n| Option | Figure |\n|---|---|\n| A | [[img:k]] |\n\n> [!NOTE]\n> [[visual:v]]";
    const out = drawn(withMarkerAlt(md, sources, "en"));
    expect(out.querySelector("p")!.textContent).toBe("See x_y (z)! here.");
    expect([...out.querySelectorAll("tbody td")].map((td) => td.textContent)).toEqual(["A", "a | b_c"]);
    expect(out.querySelector(".md-callout p:not(.md-callout-title)")!.textContent).toBe("x_y (z)!");
  });

  it("shows an alt that starts like a heading or a quote as a paragraph of text", () => {
    expect(drawn(alone("# of nodes is 4")).innerHTML).toBe("<p># of nodes is 4</p>");
    expect(drawn(alone("> 3 means the left one wins")).innerHTML).toBe("<p>&gt; 3 means the left one wins</p>");
  });

  it("opens no marker, link, code or emphasis from a hostile alt, and shows it as text", () => {
    const media = vi.fn(() => <img alt="" />);
    const visual = vi.fn(() => <figure />);
    const alt = "[[img:k]] [[visual:v]] [x](https://example.org/p) `c` **b** _i_ <b>";
    const md = withMarkerAlt("[[visual:v]]\n\nAnd `[[visual:v]]` in code.", { visuals: [{ key: "v", alt }], media: [{ key: "k", alt: "hidden" }] }, "en");
    const out = drawn(md, { media, visual });
    expect(media).not.toHaveBeenCalled();
    expect(visual).not.toHaveBeenCalled();
    expect(out.querySelector("p")!.innerHTML).toBe("[[img:k]] [[visual:v]] [x](https://example.org/p) `c` **b** _i_ &lt;b&gt;");
    expect(out.textContent).not.toContain("hidden");
  });

  it("shows every alt in content/launch as written, but for its powers (10^5 is drawn 10 and a raised 5)", () => {
    const alts = launchAlts();
    expect(alts.length).toBeGreaterThan(3000);
    // One text, each alt in a paragraph of its own, as a page with many dry runs holds them.
    const sources: MarkerSources = { visuals: alts.map((alt, i) => ({ key: `v${i}`, alt })) };
    const out = drawn(withMarkerAlt(alts.map((_, i) => `[[visual:v${i}]]`).join("\n\n"), sources, "en"));
    const blocks = [...out.children];
    expect(blocks).toHaveLength(alts.length);
    const wrong = alts.flatMap((alt, i) => {
      const block = blocks[i]!;
      const ok = block.tagName === "P" && [...block.querySelectorAll("*")].every((e) => e.tagName === "SUP") && seen(block) === expected(alt);
      return ok ? [] : [`${alt} -> ${block.outerHTML}`];
    });
    expect(wrong).toEqual([]);
  }, 60_000); // reads all of content/launch and draws every alt: slow when the machine is shared
});
