// @vitest-environment node
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

/**
 * What Learn's screens load, read from the build's own manifest (Vite's `.vite/manifest.json`; P25a, PLAN §4b): the
 * dry-run player (`@parikshaa/brand/dryrun`, its CSS and the visual core) and the picture Figure are chunks of their
 * own that a page fetches only when it has a dry run or a picture near the screen. A static import of either from a
 * screen's chunk, or from anything that chunk imports, would put the player on every problem's first load (the
 * workspace's chunk is at its budget's edge), so the build is checked here, not by eye. It builds as
 * `npm run build -w @parikshaa/web` does, so core must be built first (`npm run build`; `npm run check` does).
 */

interface Chunk {
  readonly file: string;
  readonly src?: string;
  /** A shared chunk's name (the module it is named after): `_visuals-<hash>.js` is named "visuals". */
  readonly name?: string;
  readonly isDynamicEntry?: boolean;
  readonly imports?: readonly string[];
  readonly dynamicImports?: readonly string[];
  readonly css?: readonly string[];
}

const ROOT = join(__dirname, "../..");
let out: string;
let manifest: Record<string, Chunk>;

beforeAll(async () => {
  out = mkdtempSync(join(tmpdir(), "learn-chunks-"));
  // The production build, as `npm run build` makes it (vitest sets NODE_ENV to "test", which picks React's dev runtime).
  const env = process.env["NODE_ENV"];
  process.env["NODE_ENV"] = "production";
  try {
    await build({ root: ROOT, configFile: join(ROOT, "vite.config.ts"), mode: "production", logLevel: "silent", build: { outDir: out, emptyOutDir: true, manifest: true, reportCompressedSize: false } });
  } finally {
    process.env["NODE_ENV"] = env;
  }
  manifest = JSON.parse(readFileSync(join(out, ".vite/manifest.json"), "utf8")) as Record<string, Chunk>;
}, 180_000);

afterAll(() => {
  rmSync(out, { recursive: true, force: true });
});

/** A chunk and everything it imports statically, as file names (scripts and their CSS). */
function staticFiles(key: string, seen = new Set<string>()): Set<string> {
  if (seen.has(key)) return seen;
  seen.add(key);
  for (const next of manifest[key]?.imports ?? []) staticFiles(next, seen);
  return seen;
}
const filesOf = (keys: Set<string>): string[] => [...keys].flatMap((k) => [manifest[k]!.file, ...(manifest[k]!.css ?? [])]);
/** A chunk's key by its source (an entry, a dynamic import) or, for a shared chunk, by its name. */
const keyOf = (src: string): string => {
  const key = Object.keys(manifest).find((k) => manifest[k]!.src === src || k === src || (k.startsWith("_") && manifest[k]!.name === src && k.endsWith(".js")));
  if (key === undefined) throw new Error(`${src} is not in the build`);
  return key;
};

describe("Learn's chunks (vite manifest)", () => {
  it("the player and the Figure are dynamic chunks of their own: dryrun-*.js with dryrun-*.css, figure-*.js with figure-*.css", () => {
    const player = manifest[keyOf("../brand/src/dryrun.tsx")]!;
    expect(player.isDynamicEntry).toBe(true);
    expect(player.file).toMatch(/^assets\/dryrun-[\w-]+\.js$/);
    const figure = manifest[keyOf("../brand/src/figure.tsx")]!;
    expect(figure.isDynamicEntry).toBe(true);
    expect(figure.file).toMatch(/^assets\/figure-[\w-]+\.js$/);
    // The interactive picture of an ML problem (scene.tsx), and its box in the workspace: a chunk each.
    const scene = manifest[keyOf("../brand/src/scene.tsx")]!;
    expect(scene.isDynamicEntry).toBe(true);
    expect(scene.file).toMatch(/^assets\/scene-[\w-]+\.js$/);
    expect(manifest[keyOf("src/learn/problem-scene.tsx")]!.isDynamicEntry).toBe(true);
    const css = Object.values(manifest).map((c) => c.file);
    expect(css.some((f) => /^assets\/dryrun-[\w-]+\.css$/.test(f))).toBe(true);
    expect(css.some((f) => /^assets\/figure-[\w-]+\.css$/.test(f))).toBe(true);
    // Learn's own part, shared by the screens that draw content: visuals-*.js.
    expect(manifest[keyOf("visuals")]!.file).toMatch(/^assets\/visuals-[\w-]+\.js$/);
  });

  it.each(["LearnWorkspace", "LearnLesson", "LearnEditorial", "LearnAptitude", "LearnApp", "LearnStageTests"])("%s loads neither statically: only on demand", (screen) => {
    const key = keyOf(`src/learn/${screen}.tsx`);
    const files = filesOf(staticFiles(key));
    expect(files.filter((f) => /\/(dryrun|figure|scene|problem-scene)-/.test(f))).toEqual([]);
    // The index (every page's first load) holds neither.
    expect(filesOf(staticFiles(keyOf("index.html"))).some((f) => /\/(dryrun|figure|scene|problem-scene)-/.test(f))).toBe(false);
  });

  it("the player is reached from Learn's content through a dynamic import, and the core it needs comes with it", () => {
    const visuals = manifest[keyOf("visuals")]!;
    expect(visuals.dynamicImports).toEqual(expect.arrayContaining([keyOf("../brand/src/dryrun.tsx"), keyOf("../brand/src/figure.tsx")]));
    // The visual core (guard, layout) comes in the player's own chunk: no chunk of its own that a page loads.
    expect(Object.values(manifest).some((c) => /\/(visual|visuals)-[\w-]+\.js$/.test(c.file) && c.name !== "visuals")).toBe(false);
  });

  it("what draws a formula is a chunk of its own with its styles, fetched by a text that has one", () => {
    // Aptitude's pages import it outright, so the build shares the one chunk between them and the dynamic import.
    const maths = keyOf("maths");
    expect(manifest[maths]!.css?.some((f) => /\/maths-/.test(f))).toBe(true);
    expect(manifest[keyOf("visuals")]!.dynamicImports).toContain(maths);
    for (const screen of ["LearnWorkspace", "LearnLesson", "LearnEditorial", "LearnApp"]) {
      expect(filesOf(staticFiles(keyOf(`src/learn/${screen}.tsx`))).filter((f) => /\/maths-/.test(f))).toEqual([]);
    }
  });

  it("the web entry stays whole: no Learn module splits it (the content markers come from @parikshaa/core/markers)", () => {
    // A Learn chunk importing a module of core's browser barrel that the entry does not use split the entry into a
    // dozen chunks (rolldown, measured 8 Dec 2026); the entry's own static imports are only these, core's source in
    // its one chunk (vite.config.ts codeSplitting group "core", which the contest chunks share with it).
    const names = (manifest["index.html"]!.imports ?? []).map((k) => manifest[k]!.name ?? k);
    expect([...names].sort()).toEqual(["core", "createLucideIcon", "jsx-runtime"]);
  });
});
