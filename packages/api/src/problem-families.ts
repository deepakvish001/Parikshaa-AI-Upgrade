import type { OwnFamily, TextLanguage } from "@parikshaa/core";
import type { TrackPlace } from "@parikshaa/store";
import { FAMILY_TRACKS } from "./content/family-tracks.js";
import type { CourseHeadings } from "./course-problems.js";

/**
 * The pages beside DSA Problems (core problem-families.ts): ML Problems and Web Problems, each from its first problem to
 * its last. A stage is one of the family's tracks (content/family-tracks.ts), a chapter one of its modules. Every stage
 * and chapter is named, those with no problem on the site yet too: the page says which are still to come.
 */

/** The tracks each family's page reads its order from. */
export const familySlugs = (family: OwnFamily): readonly string[] => FAMILY_TRACKS[family].map((t) => t.slug);

export interface FamilyOrder {
  /** The chapters in order. */
  readonly modules: readonly { readonly track: string; readonly title: string; readonly title_hg: string }[];
  /** Each problem that stands in one, by its id: its number, from 1, and its chapter's place in `modules`. */
  readonly problems: ReadonlyMap<string, { readonly no: number; readonly module: number }>;
}

/** A family's order from where its problems stand on the site: the stages' chapters as written, and after them any module staff added. */
export function familyOrder(family: OwnFamily, places: readonly TrackPlace[]): FamilyOrder {
  const modules: { track: string; title: string; title_hg: string }[] = [];
  const at = new Map<string, number>();
  const key = (track: string, title: string) => `${track}\n${title}`;
  FAMILY_TRACKS[family].forEach((stage, i) => {
    const own = places.filter((p) => p.track === i).map((p) => p.module);
    const named = new Set(stage.chapters.map((c) => c.title));
    for (const c of [...stage.chapters, ...[...new Set(own)].filter((title) => !named.has(title)).map((title) => ({ title, title_hg: title }))]) {
      at.set(key(stage.slug, c.title), modules.length);
      modules.push({ track: stage.slug, title: c.title, title_hg: c.title_hg });
    }
  });
  const slugs = familySlugs(family);
  const placed = places.map((p) => ({ id: p.id, module: at.get(key(slugs[p.track]!, p.module))! })).sort((a, b) => a.module - b.module);
  return { modules, problems: new Map(placed.map((p, i) => [p.id, { no: i + 1, module: p.module }])) };
}

/** A family's stages and chapters as the problem list's headings, in the reading language asked for. */
export function familyHeadings(family: OwnFamily, order: FamilyOrder, want: TextLanguage | undefined): CourseHeadings {
  const lang: TextLanguage = want === "hi-Latn" ? "hi-Latn" : "en";
  const titleOf = (t: { readonly title: string; readonly title_hg: string }) => (lang === "en" ? t.title : t.title_hg);
  const stages = new Map(FAMILY_TRACKS[family].map((t) => [t.slug, t]));
  return {
    track: family,
    total: order.problems.size,
    modules: order.modules.map((m) => ({ title: titleOf(m), stage: titleOf(stages.get(m.track)!), lang, id: stages.get(m.track)!.folder, track: m.track })),
  };
}
