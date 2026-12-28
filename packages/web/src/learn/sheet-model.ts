import type { CatalogFaq, SheetItem, SheetLevelView, SheetOpening, SheetSection, SheetView } from "@parikshaa/core/browser";
import type { TrackView } from "../practice/client.ts";
import { countsToward } from "./courses.ts";
import type { TextLang } from "./text-lang.ts";

/** A sheet as its page draws it (LearnSheet.tsx), and as a lesson is read in it (LearnLesson.tsx): the catalog's, or a track made into one. */

/** What the page draws: a catalog sheet as served, or a track made into one (one level: each module a section). */
export interface SheetModel {
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  /** About (Markdown): the catalog's body, or the track's description. */
  readonly body: string;
  readonly faq: readonly CatalogFaq[];
  readonly opening: SheetOpening;
  readonly levels: readonly SheetLevelView[];
  readonly sections: readonly SheetSection[];
  readonly online: number | null;
  /** The track a lesson's module is read from (none for a sheet filled by hand). */
  readonly track: string | null;
  readonly textLanguage: TextLang | undefined;
  readonly textLanguages: readonly TextLang[] | undefined;
  /** Served by the catalog (asks List or Focus mode on its first opening); false for a track shown as before TP1. */
  readonly catalog: boolean;
}

export const fromCatalog = (view: SheetView): SheetModel => ({
  slug: view.slug,
  title: view.title,
  subtitle: view.subtitle,
  body: view.body,
  faq: view.faq,
  opening: view.opening,
  levels: view.levels,
  sections: view.sections,
  online: view.online,
  track: view.track,
  textLanguage: view.textLanguage,
  textLanguages: view.textLanguages,
  catalog: true,
});

const TIER_OF = { easy: 1, medium: 2, hard: 3 } as const;

/** A track as a one-level sheet: each module a section of one sub-section (itself); levels named by learn-config `levelNames`. */
export function fromTrack(view: TrackView, levelNames: { readonly easy: string; readonly medium: string; readonly hard: string }): SheetModel {
  // Done of total as the API's sheets count it: lessons and code problems; an MCQ shows, as a quiz, but does not count (owner, 17 Dec 2026).
  const tally = (items: readonly SheetItem[]) => {
    const counted = items.filter(countsToward);
    return { done: counted.filter((i) => i.status === "done").length, total: counted.length };
  };
  const sections = view.modules.map((m, i): SheetSection => {
    const items = m.items.map(
      (x): SheetItem => ({
        kind: x.kind,
        slug: x.slug,
        title: x.title,
        difficulty: x.difficulty,
        estMinutes: x.estMinutes,
        status: x.status,
        locked: x.locked,
        languages: x.languages ?? [],
        quiz: x.quiz ?? 0,
        tier: x.difficulty === null ? null : TIER_OF[x.difficulty],
        extras: { video: null, links: [] },
      }),
    );
    const id = `${view.slug}-m${i + 1}`;
    return { id, title: m.title, ...tally(items), subsections: [{ id, title: m.title, ...tally(items), items }] };
  });
  const items = sections.flatMap((s) => s.subsections.flatMap((x) => x.items));
  const levels = (["easy", "medium", "hard"] as const)
    .map((d): SheetLevelView => ({ tier: TIER_OF[d], label: levelNames[d], ...tally(items.filter((x) => x.difficulty === d)) }))
    .filter((l) => l.total > 0);
  return {
    slug: view.slug,
    title: view.title,
    subtitle: "",
    body: view.description,
    faq: [],
    opening: "list",
    levels,
    sections,
    online: null,
    track: view.slug,
    textLanguage: view.textLanguage,
    textLanguages: view.textLanguages,
    catalog: false,
  };
}

/** Where an item opens from the list: a lesson in Learn's reader (with the sheet's track, for the way back), a problem at its address. */
export const sheetItemPath = (item: Pick<SheetItem, "kind" | "slug">, track: string | null): string =>
  item.kind === "lesson" ? `lessons/${encodeURIComponent(item.slug)}${track === null ? "" : `?track=${encodeURIComponent(track)}`}` : `problems/${encodeURIComponent(item.slug)}`;
