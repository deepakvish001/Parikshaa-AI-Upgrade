/// <reference types="node" />
// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Three layout faults the contest pages had in a browser (jsdom lays nothing out, so the rules that fixed them are
 * held here; Chromium measured each at 1440, 960, 800, 600, 390 and 320 px when they were fixed):
 * - the candidate drawer's tab bar shrank to 1 px under a tall tab (a scrolling flex child has no minimum height);
 * - below 960 px the wizard's step row set the form's width (about 916 px at every width);
 * - a contestant's long unbroken name, question or appeal widened the wall, Messages or a case drawer.
 */

const css = readFileSync(new URL("./Contests.css", import.meta.url), "utf8").replace(/\s+/g, " ");
const rule = (selector: string, inside = css) => {
  const at = inside.indexOf(`${selector} {`);
  return at < 0 ? null : inside.slice(at, inside.indexOf("}", at));
};
const media = (query: string) => {
  const at = css.indexOf(`@media (${query}) {`);
  return at < 0 ? "" : css.slice(at, css.indexOf("} }", at) + 3);
};

describe("the contest pages' layout rules", () => {
  it("keeps a drawer's tab bar and tables at their height", () => {
    expect(rule(".ct-drawer > *")).toContain("flex-shrink: 0");
  });

  it("lets the wizard's steps scroll inside the rail below 960 px", () => {
    expect(rule(".ct-wizard", media("max-width: 960px"))).toContain("grid-template-columns: minmax(0, 1fr)");
    expect(rule(".ct-rail", media("max-width: 960px"))).toContain("min-width: 0");
  });

  it("wraps what a contestant writes, however long its words", () => {
    const tile = rule(".ct-tile-body");
    expect(tile).toContain("overflow-wrap: anywhere");
    // The tile is a button, and buttons do not wrap: without this the name runs on over the next tile.
    expect(tile).toContain("white-space: normal");
    for (const selector of [".ct-questions p", ".ct-answer", ".ct-appeal"]) expect(rule(selector), selector).toContain("overflow-wrap: anywhere");
    expect(rule(".ct-wall", media("max-width: 480px"))).toContain("grid-template-columns: minmax(0, 1fr)");
  });
});
