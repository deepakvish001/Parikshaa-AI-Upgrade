import type { SheetItem, SheetSection } from "@parikshaa/core/browser";
import type { TrackItem } from "../practice/client.ts";
import { chapterPath, countsToward, isQuiz, itemPath, modulesOf, twoParts, type Chapter, type CourseDef, type CourseModule, type CourseView } from "./courses.ts";
import { LEVELS, type Folder, type FolderGroup, type FolderRow } from "./folders.ts";

/** A course and a sheet as folders (folders.ts): modules and their chapters, sections and their lists. */

export const SOON = "Lesson coming soon";
/** The folder of a module's problems that are before any lesson. */
const PRACTICE = "Practice";

type Item = Pick<TrackItem, "kind" | "slug" | "title" | "difficulty" | "estMinutes" | "status" | "locked" | "languages" | "topic" | "doneOn">;

function rowOf(item: Item, to: string, more: Partial<FolderRow> = {}): FolderRow {
  return {
    kind: item.kind === "lesson" ? "lesson" : isQuiz(item) ? "quiz" : "problem",
    slug: item.slug,
    title: item.title,
    to,
    difficulty: item.difficulty,
    minutes: item.estMinutes,
    status: item.status,
    locked: item.locked,
    counts: countsToward(item),
    topic: item.topic,
    doneOn: item.doneOn,
    ...more,
  };
}

function chapterFolder(chapter: Chapter, course: string | null, track: string, key: string, alone: boolean): Folder {
  const named = chapter.lesson ?? chapter.toCome;
  const lesson = chapter.lesson === null ? undefined : itemPath(chapter.lesson, course, track);
  const rows = [...(chapter.lesson === null ? [] : [rowOf(chapter.lesson, lesson!)]), ...chapter.problems.map((p) => rowOf(p, itemPath(p, course, track), { lesson }))];
  if (named === null) return { key, name: alone ? null : PRACTICE, rows };
  return { key: named.slug, name: twoParts(named.title)[0], rows, to: lesson ?? chapterPath(named.slug, course, track), ...(chapter.lesson === null ? { note: SOON } : {}) };
}

const moduleGroup = (module: CourseModule, key: string, course: string | null, track: string, lang?: string): FolderGroup => ({
  key,
  name: module.title,
  lang,
  subs: module.chapters.map((c, i) => chapterFolder(c, course, track, `${key}-${i}`, module.chapters.length === 1)),
});

/** A course's modules, each with its chapters (`course` null: the whole track, no course). */
export const courseGroups = (laid: CourseView, course: Pick<CourseDef, "id"> | null, track: string, lang?: string): readonly FolderGroup[] => modulesOf(laid).map(({ module, key }) => moduleGroup(module, key, course?.id ?? null, track, lang));

/** The key of the folder a lesson or a problem of a course is in. */
export function folderOf(groups: readonly FolderGroup[], item: Pick<TrackItem, "kind" | "slug">): string | null {
  for (const g of groups) for (const s of g.subs) if ((item.kind === "lesson" && s.key === item.slug) || s.rows.some((r) => r.slug === item.slug && (r.kind === "lesson") === (item.kind === "lesson"))) return s.name === null ? g.key : s.key;
  return null;
}

/** A sheet's sections and their lists. One whose only list has its own name has no folders in it. */
export function sheetGroups(sections: readonly SheetSection[], to: (item: Pick<SheetItem, "kind" | "slug">) => string, level: (item: SheetItem) => string | null, lang?: string): readonly FolderGroup[] {
  return sections.map((section): FolderGroup => {
    const alone = section.subsections.length === 1 && section.subsections[0]!.title === section.title;
    return {
      key: section.id,
      name: section.title,
      lang,
      subs: section.subsections.map((sub): Folder => {
        let lesson: string | undefined;
        const rows = sub.items.map((item) => {
          const own = to(item);
          if (item.kind === "lesson") lesson = own;
          return rowOf(item, own, { lesson: item.kind === "lesson" ? undefined : lesson, level: level(item), difficulty: item.tier === null ? item.difficulty : LEVELS[item.tier - 1]!, video: item.extras.video?.url ?? null });
        });
        return { key: alone ? `${sub.id}-0` : sub.id, name: alone ? null : sub.title, rows, ...(rows[0]?.kind === "lesson" ? { to: rows[0].to } : {}) };
      }),
    };
  });
}

