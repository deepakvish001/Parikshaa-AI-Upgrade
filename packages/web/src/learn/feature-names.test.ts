// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { COURSE_SCREEN, EDITORIAL_SCREEN, LEARN_GROUPS, LEARN_SCREENS, LESSON_SCREEN, PROBLEM_SCREEN } from "./screens.ts";

/**
 * Our words, not another site's (TUF-PARITY-PLAN §3, TP0 Lane A): no learner
 * string (the EN/HG/HI `Tri`s) and no console label carries a competitor's
 * feature name. The plan copies patterns, never names, copy or colours.
 */

/** Names that belong to takeUforward's product, in any case and spacing. */
const BANNED = /\b(planly|note\s*space|code\s*space|buganizer|prep\s*hub|zen(\s*mode)?|shields?)\b/i;

const packages = fileURLToPath(new URL("../../../", import.meta.url));
// The whole web app (its locale catalogues and the frozen contest screens too: reading them changes nothing),
// the shared kit, the console, and the API, whose messages, notifications and emails reach a learner.
const roots = ["web/src", "brand/src", "console/src", "api/src"].map((dir) => join(packages, dir));

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "node_modules" ? [] : sources(path);
    return /\.(tsx?|json)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

/** What a person can read in a file: its string literals and its JSX text, not its identifiers (an icon named `Shield` is fine). */
function readable(source: string): string[] {
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
  const literals = [...code.matchAll(/"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)].map((m) => m[1] ?? m[2] ?? m[3] ?? "");
  const jsxText = [...code.matchAll(/>([^<>{}]+)</g)].map((m) => m[1]!);
  return [...literals, ...jsxText];
}

describe("feature names", () => {
  it("leaves every screen's Tri label in our own words", () => {
    const all = [...LEARN_GROUPS, ...LEARN_SCREENS, COURSE_SCREEN, LESSON_SCREEN, PROBLEM_SCREEN, EDITORIAL_SCREEN];
    const texts = all.flatMap((entry) => Object.values(entry).flatMap((value: unknown) => (Array.isArray(value) ? value : [value])));
    expect(texts.length).toBeGreaterThan(20);
    const bad = texts.filter((value): value is string => typeof value === "string" && BANNED.test(value));
    expect(bad).toEqual([]);
  });

  it("puts no competitor's feature name in a learner string, a locale catalogue, a console label or an API message", () => {
    const files = roots.flatMap(sources);
    expect(files.length).toBeGreaterThan(50);
    const hits = files.flatMap((file) =>
      readable(readFileSync(file, "utf8"))
        .filter((text) => BANNED.test(text))
        .map((text) => `${relative(packages, file)}: ${text.trim().slice(0, 80)}`),
    );
    expect(hits).toEqual([]);
  });

  it("catches the names it is meant to", () => {
    for (const name of ["Planly", "NoteSpace", "Code Space", "Buganizer", "Zen mode", "2 shields left", "PrepHub"]) expect(BANNED.test(name), name).toBe(true);
    for (const name of ["Shielded", "zenith", "Aaj", "Revision"]) expect(BANNED.test(name), name).toBe(false);
  });
});
