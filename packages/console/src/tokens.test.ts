/// <reference types="node" />
// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * The design tokens keep their promises (docs/DESIGN.md): every pair of text
 * and background a component is allowed to use meets WCAG 2.1 AA in both
 * themes, and there is one dark palette, not two that drift apart.
 */

const read = (file: string) => readFileSync(new URL(`../../brand/src/${file}`, import.meta.url), "utf8");
const css = read("tokens.css");
/** Learn's names (learn.css), laid over the brand's: aliases of them, or values of their own. */
const learnCss = read("learn.css");
/** The v7 look (look.css), over both on Learn, the exam app and the contests; learn-look.css has the shades of its tones. */
const lookCss = read("look.css");
const toneCss = read("learn-look.css");

/** The declarations inside the block that starts at `opener`. */
function block(opener: string, source = css): Map<string, string> {
  const start = source.indexOf(opener);
  expect(start, opener).toBeGreaterThanOrEqual(0);
  const body = source.slice(source.indexOf("{", start) + 1, source.indexOf("}", start));
  return new Map([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!.trim()]));
}

const light = block(":root {");
const darkMedia = block(':root:not([data-theme="light"])');
const darkAttr = block(':root[data-theme="dark"],');
const learnLight = block(":root {", learnCss);
const learnDarkMedia = block(':root:not([data-theme="light"])', learnCss);
const learnDarkAttr = block(':root[data-theme="dark"],', learnCss);

const lookLight = new Map([...block(':root:root[data-look="v7"] {', lookCss), ...block(':root:root[data-look="v7"] {', toneCss)]);
const lookDark = new Map([...block(':root:root[data-look="v7"][data-theme="dark"],', lookCss), ...block(':root:root[data-look="v7"][data-theme="dark"],', toneCss)]);

/** A token's colour in a theme: its own value, following var() back to the light palette. */
function colour(theme: Map<string, string>, name: string, base = light): string {
  let value = theme.get(name) ?? base.get(name);
  for (let i = 0; value?.startsWith("var(") && i < 5; i++) value = theme.get(value.slice(4, -1)) ?? base.get(value.slice(4, -1));
  expect(value, name).toMatch(/^#[0-9a-f]{6}$/i);
  return value!;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
};

/** `color-mix(in oklab, var(--t) N%, #hex)` with a tone in the place of --t, as the browser mixes it. */
function mixed(mix: string, tone: string): string {
  const [, share, base] = /^color-mix\(in oklab, var\(--t\) (\d+)%, (#[0-9a-f]{6})\)$/i.exec(mix)!;
  const lab = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s] as const;
  };
  const [a, b, n] = [lab(tone), lab(base!), Number(share) / 100];
  const [L, A, B] = a.map((v, i) => v * n + b[i]! * (1 - n)) as [number, number, number];
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return `#${rgb.map((c) => Math.round(Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)) * 255).toString(16).padStart(2, "0")).join("")}`;
}

/** [foreground, background] pairs a component may put together. */
const PAIRS: readonly (readonly [string, string])[] = [
  ["--text", "--bg"],
  ["--text", "--surface"],
  ["--text-secondary", "--surface"],
  ["--text-secondary", "--bg"],
  ["--text-muted", "--surface"],
  ["--text-muted", "--bg"],
  ["--text-muted", "--surface-2"],
  ["--text-muted", "--surface-sunken"],
  ["--primary", "--surface"],
  ["--primary", "--bg"],
  ["--primary", "--primary-soft"],
  ["--on-primary", "--primary"],
  ["--accent-text", "--surface"],
  ["--accent-text", "--bg"],
  ["--on-accent-solid", "--accent-solid"],
  ["--on-neutral-solid", "--neutral-solid"],
  ...["success", "warning", "danger", "review", "info"].flatMap((s) => [
    [`--${s}`, "--surface"] as const,
    [`--${s}`, "--bg"] as const,
    [`--${s}`, `--${s}-soft`] as const,
    [`--on-${s}-solid`, `--${s}-solid`] as const,
  ]),
  ["--chrome-text", "--chrome"],
  ["--chrome-text-strong", "--chrome"],
  ["--chrome-success", "--chrome"],
  ["--chrome-warning", "--chrome"],
  ["--chrome-danger", "--chrome"],
];

/** Learn's text on Learn's surfaces (DESIGN-SYSTEM §3: every readable text 4.5:1, --ink-3 and --ink-4 too). */
const LEARN_PAIRS: readonly (readonly [string, string])[] = [
  ...["--ink", "--ink-2", "--ink-3", "--ink-4"].flatMap((ink) => ["--page", "--panel", "--panel-2", "--sunk", "--raised", "--overlay", "--field"].map((bg) => [ink, bg] as const)),
  ...["--pen-text", "--red-text", "--tick-text", "--ai-text", "--coin", "--teal", "--marker-ink"].flatMap((fg) => [[fg, "--page"] as const, [fg, "--panel"] as const]),
  ["--on-pen", "--pen"],
  ["--on-red", "--red"],
  ["--on-tick", "--tick"],
  ["--on-ai", "--ai"],
  // A language course's cover and its corner (LearnCourse.tsx, the mock's `--coin` cover).
  ["--on-coin", "--coin"],
  // A course cover's label (LearnCourse.tsx), the same in both themes.
  ["--cover-label-ink", "--cover-label"],
  ["--cover-label-brand", "--cover-label"],
  ...["--code-gutter", "--code-kw", "--code-str", "--code-num", "--code-fn", "--code-com", "--code-ty"].map((fg) => [fg, "--code-bg"] as const),
];

describe("design tokens", () => {
  for (const [name, theme] of [
    ["light", light],
    ["dark", darkAttr],
  ] as const) {
    it(`meet WCAG AA for every pair a component may use, ${name}`, () => {
      const failing = PAIRS.map(([fg, bg]) => [fg, bg, contrast(colour(theme, fg), colour(theme, bg))] as const).filter(([, , ratio]) => ratio < 4.5);
      expect(failing.map(([fg, bg, r]) => `${fg} on ${bg}: ${r.toFixed(2)}`)).toEqual([]);
    });
  }

  it("keep one dark palette: the system's and the switch's are the same", () => {
    expect([...darkMedia]).toEqual([...darkAttr]);
  });

  it("keep one dark palette in Learn's names too", () => {
    expect([...learnDarkMedia]).toEqual([...learnDarkAttr]);
  });

  for (const [name, theme] of [
    ["light", new Map([...light, ...learnLight])],
    ["dark", new Map([...light, ...learnLight, ...darkAttr, ...learnDarkAttr])],
  ] as const) {
    it(`meet WCAG AA in Learn's names, ${name}`, () => {
      const base = new Map([...light, ...learnLight]);
      const failing = LEARN_PAIRS.map(([fg, bg]) => [fg, bg, contrast(colour(theme, fg, base), colour(theme, bg, base))] as const).filter(([, , ratio]) => ratio < 4.5);
      expect(failing.map(([fg, bg, r]) => `${fg} on ${bg}: ${r.toFixed(2)}`)).toEqual([]);
    });
  }

  // Learn's look over both: the brand's pairs and Learn's, and the shades each section's tone gives (`.ln-tone`).
  for (const [name, theme] of [
    ["light", new Map([...light, ...learnLight, ...lookLight])],
    ["dark", new Map([...light, ...learnLight, ...darkAttr, ...learnDarkAttr, ...lookLight, ...lookDark])],
  ] as const) {
    it(`meet WCAG AA in Learn's look, ${name}`, () => {
      // Submit's green (`.ln-btn-go`) is this look's own.
      const failing = [...PAIRS, ...LEARN_PAIRS, ["--on-pen", "--go"] as const].map(([fg, bg]) => [fg, bg, contrast(colour(theme, fg, theme), colour(theme, bg, theme))] as const).filter(([, , ratio]) => ratio < 4.5);
      expect(failing.map(([fg, bg, r]) => `${fg} on ${bg}: ${r.toFixed(2)}`)).toEqual([]);
    });

    it(`meet WCAG AA on every section's tile in Learn's look, ${name}`, () => {
      const shades = new Map([...block(".ln-tone {", toneCss), ...(name === "dark" ? block('[data-theme="dark"] .ln-tone {', toneCss) : [])]);
      const tones = [...lookLight.keys()].filter((k) => k.startsWith("--tone-"));
      expect(tones.length).toBe(11);
      const failing = tones.flatMap((tone) => {
        const shade = (k: string) => mixed(shades.get(k)!, colour(theme, tone, theme));
        return [
          [`${tone} words on the tile`, contrast(shade("--tx"), shade("--tb"))] as const,
          [`${tone} words on the stronger tile`, contrast(shade("--tx"), shade("--tb2"))] as const,
          [`${tone} text beside them`, contrast(colour(theme, "--ink-2", theme), shade("--tb"))] as const,
          [`${tone} faint text beside them`, contrast(colour(theme, "--ink-3", theme), shade("--tb"))] as const,
        ].filter(([, ratio]) => ratio < 4.5);
      });
      expect(failing.map(([what, r]) => `${what}: ${r.toFixed(2)}`)).toEqual([]);
    });
  }

  it("meet WCAG AA on the night-blue foot, the same in both themes", () => {
    const failing = ["--on-night", "--on-night-2", "--on-night-3", "--on-night-gold"].flatMap((fg) => ["--night", "--night-2", "--night-3"].map((bg) => [fg, bg, contrast(lookLight.get(fg)!, lookLight.get(bg)!)] as const)).filter(([, , r]) => r < 4.5);
    expect(failing).toEqual([]);
  });

  it("re-value in dark every colour Learn's look sets outright", () => {
    const literal = [...lookLight].filter(([name, value]) => /^#/.test(value) && !/^--(tone|mask|(on-)?night)/.test(name)); // the same in both themes on purpose
    expect(literal.filter(([name]) => !lookDark.has(name)).map(([name]) => name)).toEqual([]);
  });

  it("re-value in dark every colour Learn's names set outright", () => {
    // Except a course's book cover (`--cover-*`, LearnCourse.tsx): a printed object, the same in both themes on purpose.
    const literal = [...learnLight].filter(([name, value]) => /^#/.test(value) && !name.startsWith("--cover-"));
    expect(literal.filter(([name]) => !learnDarkAttr.has(name)).map(([name]) => name)).toEqual([]);
  });

  it("point every face at a file the font packages have", () => {
    const missing = [read("fonts.css"), learnCss, lookCss]
      .flatMap((source) => [...source.matchAll(/url\("(@fontsource[^"]+)"\)/g)].map((m) => m[1]!))
      .filter((file) => !existsSync(new URL(`../../../node_modules/${file}`, import.meta.url)));
    expect(missing).toEqual([]);
  });

  it("re-value in dark every colour the light theme sets outright", () => {
    // A literal light colour left out of the dark list would show through in dark.
    const literal = [...light].filter(([name, value]) => /^#/.test(value) && !/^--(on-)?(brand|saffron|gray|medal)-/.test(name) && !/^--chrome-(text|success|warning|danger)/.test(name));
    const exempt = new Set(["--text-on-primary", "--accent-solid-hover", "--on-accent-solid", "--on-warning-solid", "--success", "--warning", "--danger", "--chrome-2"]);
    const missing = literal.filter(([name]) => !darkAttr.has(name) && !exempt.has(name)).map(([name]) => name);
    expect(missing).toEqual([]);
  });
});
