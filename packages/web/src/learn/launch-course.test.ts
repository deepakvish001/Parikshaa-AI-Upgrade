import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { LAUNCH_TRACK } from "./launch.ts";
import { LAUNCH_STAGES } from "./launch-course.ts";

/**
 * launch-course.ts against the curriculum it is made from
 * (docs/content/curriculum/dsa-cp.json) and the stage bundles on the branch
 * (content/launch/S*): a change to either fails here until
 * `node scripts/learn-launch-course.mjs` is run again.
 */

interface Curriculum {
  readonly id: string;
  readonly totals: { readonly stages: number; readonly modules: number; readonly chapters: number };
  readonly levels: readonly { readonly id: string; readonly title: string; readonly modules: readonly { readonly chapters: readonly { readonly slug: string }[] }[] }[];
}

const ROOT = join(__dirname, "../../../..");
const curriculum = JSON.parse(readFileSync(join(ROOT, "docs/content/curriculum/dsa-cp.json"), "utf8")) as Curriculum;

/** The generator's own reading of the curriculum: what it would write into launch-course.ts. */
interface Generator {
  launchStages(curriculum: Curriculum): readonly { readonly id: string; readonly title: readonly string[] }[];
}
const generator = (await import(pathToFileURL(join(ROOT, "scripts/learn-launch-course.mjs")).href)) as Generator;

describe("the launch course's stages", () => {
  it("are the curriculum's: its ids, module counts and chapters, in order (run node scripts/learn-launch-course.mjs)", () => {
    expect(curriculum.id).toBe(LAUNCH_TRACK);
    expect(
      LAUNCH_STAGES.map((s) => ({ id: s.id, modules: s.modules, chapters: s.chapters })),
    ).toEqual(curriculum.levels.map((l) => ({ id: l.id, modules: l.modules.length, chapters: l.modules.flatMap((m) => m.chapters.map((c) => c.slug)) })));
    expect(LAUNCH_STAGES).toHaveLength(curriculum.totals.stages);
    expect(LAUNCH_STAGES.reduce((n, s) => n + s.modules, 0)).toBe(curriculum.totals.modules);
    expect(LAUNCH_STAGES.reduce((n, s) => n + s.chapters.length, 0)).toBe(curriculum.totals.chapters);
  });

  it("have an English title with no Devanagari (Learn's chrome is English only), and no chapter in two places", () => {
    for (const s of LAUNCH_STAGES) expect(s.title).toHaveLength(1);
    for (const s of LAUNCH_STAGES) expect(s.title[0].trim(), s.id).not.toBe("");
    for (const s of LAUNCH_STAGES) expect(s.title[0], s.id).not.toMatch(/[\u0900-\u097F]/);
    const slugs = LAUNCH_STAGES.flatMap((s) => s.chapters);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("carry the generator's English titles, so the file and scripts/learn-launch-course.mjs stay in step", () => {
    // The file holds one-slot titles (Learn's chrome is English only, 16 Dec 2026). The generator's first slot is
    // English, so a title changed in one place but not the other fails here, whatever else the generator emits.
    expect(LAUNCH_STAGES.map((s) => ({ id: s.id, en: s.title[0] }))).toEqual(
      generator.launchStages(curriculum).map((s) => ({ id: s.id, en: s.title[0] })),
    );
  });

  it("place every lesson in the stage bundles on the branch in its own stage", () => {
    const dir = join(ROOT, "content/launch");
    const bundles = readdirSync(dir).filter((name) => /^S\d+$/.test(name));
    let lessons = 0;
    for (const bundle of bundles) {
      const stage = LAUNCH_STAGES.find((s) => s.id === bundle);
      expect(stage, bundle).toBeDefined();
      for (const chapter of readdirSync(join(dir, bundle), { withFileTypes: true }).filter((d) => d.isDirectory())) {
        let raw: string;
        try {
          raw = readFileSync(join(dir, bundle, chapter.name, "lesson", "item.json"), "utf8");
        } catch {
          continue;
        }
        const item = JSON.parse(raw) as { slug?: string; item?: { slug: string } };
        const slug = item.item?.slug ?? item.slug;
        expect(stage!.chapters, `${bundle}/${chapter.name}`).toContain(slug);
        lessons += 1;
      }
    }
    expect(lessons).toBeGreaterThan(0);
  });
});
