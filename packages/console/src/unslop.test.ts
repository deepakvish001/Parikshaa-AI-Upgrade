/// <reference types="node" />
// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * The unslop guardrail (docs/learn/launch/TUF-PARITY-PLAN.md §3, TP0 Lane A):
 * no glow, no glass, two tracking tokens, and radius only from the scale.
 * DESIGN-SYSTEM.md and the mock (docs/learn/mock-v3/app) are the truth; what the
 * mock itself draws is on the allowlist below, by file and selector, each with
 * its reason. A new entry needs the mock (or the owner) to say so first.
 */

const packages = fileURLToPath(new URL("../../", import.meta.url));
const roots = ["brand/src", "web/src", "console/src"].map((dir) => join(packages, dir));

function cssFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "node_modules" ? [] : cssFiles(path);
    return entry.name.endsWith(".css") ? [path] : [];
  });
}

const files = roots.flatMap(cssFiles).map((path) => {
  const name = relative(packages, path).split("\\").join("/");
  // Comments become spaces, so offsets still line up with the file.
  const source = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  return { name, source };
});

/** The selector of the rule a declaration at `at` sits in. */
function selectorAt(source: string, at: number): string {
  const open = source.lastIndexOf("{", at);
  const start = Math.max(source.lastIndexOf("}", open), source.lastIndexOf("{", open - 1), source.lastIndexOf(";", open)) + 1;
  return source.slice(start, open).replace(/\s+/g, " ").trim();
}

interface Hit {
  file: string;
  line: number;
  selector: string;
  property: string;
  value: string;
}

/** Every declaration whose property matches. */
function declarations(property: RegExp): Hit[] {
  return files.flatMap(({ name, source }) =>
    [...source.matchAll(/(^|[;{\s])([\w-]+)\s*:\s*([^;{}]+);/g)]
      .filter((m) => property.test(m[2]!))
      .map((m) => {
        const at = m.index! + m[1]!.length;
        return { file: name, line: source.slice(0, at).split("\n").length, selector: selectorAt(source, at), property: m[2]!, value: m[3]!.trim() };
      }),
  );
}

const show = (hits: Hit[]) => hits.map((h) => `${h.file}:${h.line} ${h.selector} { ${h.property}: ${h.value} }`);

/** Allowed by the mock, or waiting on the owner (TUF-PARITY-PLAN §3 (b), §6). Keyed `file|selector`. */
const GLOW_ALLOWED = new Map<string, string>([
  ["brand/src/kit.css|.kit-first", "mock v43.css:596, the first-visit card"],
  ["brand/src/kit.css|.kit-first.kit-float", "mock v43.css:607, the same card floating"],
  ["web/src/learn/learn.css|.ln-top", "mock shell.css:272, Learn top bar blur: owner's decision (§6)"],
  ["web/src/learn/learn-course.css|.lc-m-dots::before", "a course cover's dot motif: a printed object (§3)"],
]);

/** Files frozen until the first test contest passes (TUF-PARITY-PLAN §4 CR). */
const FROZEN = (file: string) => file.startsWith("web/src/contest/") || /^console\/src\/.*\/Contest[^/]*\.css$/.test(file);

describe("unslop guardrail", () => {
  it("has CSS to look at", () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it("draws no radial glow outside the mock", () => {
    // Any property: a background, a mask, a border image or a token.
    const hits = declarations(/^[\w-]+$/).filter((h) => /radial-gradient\(/.test(h.value));
    expect(show(hits.filter((h) => !GLOW_ALLOWED.has(`${h.file}|${h.selector}`)))).toEqual([]);
  });

  it("draws no glow with a shadow: a blurred shadow with no offset", () => {
    // `0 0 0 3px` (a focus ring, no blur) is fine; `0 0 12px` (blur, no offset) is a glow.
    const glow = /(^|,)\s*(inset\s+)?0(px)?\s+0(px)?\s+(?!0(px|r?em)?(?![\w.]))\d*\.?\d+(px|r?em)\b/;
    const hits = declarations(/^(box-shadow|text-shadow|--[\w-]*shadow[\w-]*)$/).filter((h) => glow.test(h.value) && !FROZEN(h.file));
    expect(show(hits)).toEqual([]);
  });

  it("blurs nothing behind a surface outside the mock", () => {
    const hits = declarations(/^(-webkit-)?backdrop-filter$/).filter((h) => h.value !== "none");
    expect(show(hits.filter((h) => !GLOW_ALLOWED.has(`${h.file}|${h.selector}`)))).toEqual([]);
  });

  it("keeps every allowlisted glow real (an entry that matches nothing is stale)", () => {
    const hits = declarations(/^(background|background-image|(-webkit-)?backdrop-filter)$/).filter((h) => /radial-gradient\(|blur\(/.test(h.value));
    const used = new Set(hits.map((h) => `${h.file}|${h.selector}`));
    expect([...GLOW_ALLOWED.keys()].filter((key) => !used.has(key))).toEqual([]);
  });

  it("spaces letters only with --tracking-overline, and Learn's titles and name with --tracking-display", () => {
    const ok = /^(var\(--tracking-overline\)|0|normal|inherit)(\s*!important)?$/;
    // The approved mock v6 sets Jakarta's big titles closer (owner, 26 Dec 2026; DESIGN-SYSTEM §0): Learn's look alone.
    const display = (h: Hit) => h.value === "var(--tracking-display)" && ["brand/src/learn-look.css", "web/src/learn/logo.css"].includes(h.file);
    const hits = declarations(/^letter-spacing$/).filter((h) => !ok.test(h.value) && !display(h) && !FROZEN(h.file));
    expect(show(hits)).toEqual([]);
  });

  it("rounds corners only from the radius scale", () => {
    // The scale itself is written in px in tokens.css; nothing else is.
    // Only 0, 50% (a circle) and var(--radius-*/--r-*) are written outside it: no px, rem, em or other %.
    const hits = declarations(/radius$/).filter(
      (h) => !h.property.startsWith("--") && /(^|[\s(,])(?!0(px|r?em|%)?(?![\w.%]))(?!50%)\d*\.?\d+(px|r?em|%)/.test(h.value),
    );
    expect(show(hits)).toEqual([]);
  });

  it("defines no glow tokens: --chrome-glow, --chrome-warm-glow and --shadow-accent are none", () => {
    const tokens = declarations(/^--(chrome-glow|chrome-warm-glow|shadow-accent)$/);
    expect(tokens.length).toBeGreaterThan(0);
    expect(show(tokens.filter((h) => h.value !== "none"))).toEqual([]);
  });

  it("uses the mock's one easing", () => {
    const ease = declarations(/^--ease$/);
    expect(ease.map((h) => h.value)).toContain("cubic-bezier(0.2, 0.7, 0.2, 1)");
    expect(show(ease.filter((h) => h.value !== "cubic-bezier(0.2, 0.7, 0.2, 1)"))).toEqual([]);
  });
});
