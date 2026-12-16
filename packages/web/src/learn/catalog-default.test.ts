import { describe, expect, it } from "vitest";
import { LAUNCH_CATALOG } from "@parikshaa/core/browser";
import { COURSES, DEFAULT_COURSE, LANGUAGE_CHAPTERS } from "./courses.ts";

/**
 * TP1 (S0b): the built-in launch catalog (core learn-catalog-default.ts, made by scripts/learn-launch-course.mjs) and
 * web's course constants must say the same until lane L2a reads the catalog and deletes the constants (TP1-PLAN risk
 * "generated default drifting from courses.ts"). A change to either side without the other fails here.
 */

interface CourseMeta {
  readonly group: string;
  readonly codeLang: string | null;
  readonly tone: string;
  readonly motif: string;
  readonly label: string;
  readonly default: boolean;
}

const courses = LAUNCH_CATALOG.nodes.filter((n) => n.kind === "course");

describe("the built-in launch catalog against courses.ts", () => {
  it("has COURSES' courses in their order, with their chip, code, stage range, cover and texts", () => {
    expect(courses.map((c) => c.slug)).toEqual(COURSES.map((c) => c.id));
    for (const [i, def] of COURSES.entries()) {
      const node = courses[i]!;
      const meta = node.meta as unknown as CourseMeta;
      const source = node.source as { readonly type: string; readonly track: string; readonly from: string; readonly to: string };
      expect({ group: meta.group, codeLang: meta.codeLang, tone: meta.tone, motif: meta.motif, label: meta.label }, def.id).toEqual({
        group: def.kind,
        codeLang: def.lang,
        tone: def.tone,
        motif: def.motif,
        label: def.label,
      });
      expect(source, def.id).toEqual({ type: "track", track: def.track, from: def.from, to: def.to });
      expect([node.title, node.subtitle], def.id).toEqual([def.title[0], def.sub[0]]);
      // Hinglish where courses.ts still has it (S0a may cut its titles to English; the catalog keeps both).
      const title = def.title as readonly string[];
      const sub = def.sub as readonly string[];
      if (title.length > 1) expect(node.translations["hi-Latn"], def.id).toEqual({ title: title[1], subtitle: sub[1] });
    }
  });

  it("makes DEFAULT_COURSE its one default, and LANGUAGE_CHAPTERS its language-only chapters", () => {
    expect(courses.filter((c) => (c.meta as unknown as CourseMeta).default).map((c) => c.slug)).toEqual([DEFAULT_COURSE]);
    expect(LAUNCH_CATALOG.langOnly).toEqual(LANGUAGE_CHAPTERS);
  });
});
