import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { FACE_MODEL_URL, FACE_MODEL_VERSION } from "./face.ts";

/**
 * §6.4, §6.8: the face model (about 340 KB gzipped) is its own chunk, fetched only by `import()` in the lobby when the
 * contest checks faces, so no page and no workspace waits for it. Vite splits a chunk at a dynamic import and inlines a
 * static one, so the rule holds when the sources hold it: face-api is imported by face-model.ts alone, and nothing
 * imports face-model.ts but by `import()` (a type-only import is erased). The weights' folder is the pinned version's.
 */

const src = join(__dirname, "..");
const web = join(__dirname, "../..");

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

/** Every `import … from "x"` and `export … from "x"` that is not type-only, with what it names. */
const staticImports = (text: string): string[] =>
  [...text.matchAll(/^\s*(?:import|export)\s+(?!type\b)(?:[^'"]*?\s+from\s+)?["']([^"']+)["']/gm)].map((m) => m[1]!);

describe("the face model's chunk", () => {
  const files = sources(src).map((path) => ({ path: relative(src, path), text: readFileSync(path, "utf8") }));

  it("is the only file importing face-api", () => {
    const importers = files.filter((f) => f.text.includes("@vladmandic/face-api")).map((f) => f.path);
    expect(importers).toEqual([join("proctor", "face-model.ts")]);
  });

  it("is reached only by a dynamic import", () => {
    const statics = files.filter((f) => staticImports(f.text).some((spec) => /face-model(\.ts)?$/.test(spec))).map((f) => f.path);
    expect(statics).toEqual([]);
    const dynamic = files.filter((f) => /import\(\s*["']\.\/face-model\.ts["']\s*\)/.test(f.text)).map((f) => f.path);
    expect(dynamic).toEqual([join("proctor", "face.ts")]);
  });

  it("loads the weights of the version package.json pins, from this site", () => {
    const pinned = (JSON.parse(readFileSync(join(web, "package.json"), "utf8")) as { dependencies: Record<string, string> }).dependencies["@vladmandic/face-api"];
    expect(pinned).toBe(FACE_MODEL_VERSION);
    expect(FACE_MODEL_URL).toBe(`/proctor-model/${FACE_MODEL_VERSION}`);
  });

  it("recognises what the guard looks for", () => {
    expect(staticImports(`import { a } from "./face-model.ts";\nimport type { B } from "./face-model.ts";\nexport * from "./x.ts";\nimport "./side.ts";`)).toEqual(["./face-model.ts", "./x.ts", "./side.ts"]);
  });
});
