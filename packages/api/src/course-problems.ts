import { LAUNCH_CATALOG, type TextLanguage } from "@parikshaa/core";
import type { CourseChapter, CourseModule, CourseOrder } from "@parikshaa/store";
import { titleIn } from "./content-view.js";
import { CURRICULA } from "./content/curricula.js";

/**
 * Practice from 1 to the last: the main course's code problems in its order (store course-order.ts numbers them), and
 * the headings a list in that order has. New stages and modules come in at their place by themselves once published.
 */

/** The track Practice goes through. A site without it keeps the plain list. */
export const COURSE_TRACK = "dsa-cp";

const STAGES = CURRICULA[COURSE_TRACK]!.stages;
export const COURSE_CHAPTERS: readonly CourseChapter[] = STAGES.flatMap((s) => s.modules.flatMap((m) => m.chapters.map((slug) => ({ slug, stage: s.id }))));
/** The curriculum's modules by each title a module's row may have: where one stands whose lessons are not written yet. */
export const COURSE_MODULES: readonly CourseModule[] = STAGES.flatMap((s) =>
  s.modules.flatMap((m) => [...new Set([m.title, m.title_en ?? m.title])].map((title) => ({ title, stage: s.id, at: COURSE_CHAPTERS.findIndex((c) => c.slug === m.chapters[0]) + 1 }))),
);

/** The stages' built-in titles: the sections of the built-in sheet of the course, else the curriculum's own. */
const BUILT_IN = new Map(
  STAGES.map((s) => {
    const section = LAUNCH_CATALOG.nodes.find((n) => n.parentId === `sheet-${COURSE_TRACK}` && n.source !== null && "stage" in n.source && n.source.stage === s.id);
    return [s.id, { title: section?.title ?? s.title, texts: { textLanguage: section?.textLanguage ?? ("hi-Latn" as TextLanguage), titles: Object.fromEntries(Object.entries(section?.translations ?? {}).map(([lang, t]) => [lang, t.title])) as Partial<Record<TextLanguage, string>> } }] as const;
  }),
);

export interface CourseHeadings {
  readonly track: string;
  readonly total: number;
  readonly modules: readonly { readonly title: string; readonly stage: string | null; readonly lang: TextLanguage; /** Of a family's page (problem-families.ts): its stage's short name (`M4`) and the track the stage is. */ readonly id?: string; readonly track?: string }[];
}

/** A stage's title in the reading language asked for: as staff keep it in the catalog (`order`), else the built-in one. Null for no such stage. */
export function stageTitle(stage: string, order: CourseOrder | null, want: TextLanguage | undefined): string | null {
  const s = order?.stages.get(stage) ?? BUILT_IN.get(stage);
  return s === undefined ? null : want === undefined ? s.title : titleIn(s.texts, s.title, want);
}

/** The course's headings in the reading language asked for, where they have it. */
export function courseHeadings(order: CourseOrder, want: TextLanguage | undefined): CourseHeadings {
  return {
    track: COURSE_TRACK,
    total: order.problems.size,
    modules: order.modules.map((m) => {
      const inWant = want !== undefined && m.texts.titles[want] !== undefined;
      return {
        title: want === undefined ? m.title : titleIn(m.texts, m.title, want),
        stage: m.stage === null ? null : stageTitle(m.stage, order, want),
        lang: inWant ? want : m.texts.textLanguage,
      };
    }),
  };
}
