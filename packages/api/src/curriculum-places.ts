import type { LessonBrief, Track, TrackModule } from "@parikshaa/store";
import { CURRICULA, type CurriculumModule } from "./content/curricula.js";

/**
 * Where a track's modules and problems stand in its curriculum when no lesson says it: chapters whose lesson is not
 * written yet still show in Learn, with their problems and what they will teach (content/outlines.ts).
 *
 * - A module is the curriculum's by its first lesson that is a chapter, else by its title.
 * - A problem's chapter is the lesson before it. Where that chapter has no published lesson, the position the problem's
 *   content gives it says it (`place`, migration 0118): from S3 on, a module's chapters start at 0, 100, 200…
 *   (docs/content/curriculum/FACTORY.md). A module whose own lessons stand otherwise is left to them.
 */

/** Positions from one chapter of a module to the next. */
const CHAPTER_STEP = 100;

export interface ModulePlace {
  /** The curriculum module's slug. */
  readonly slug: string;
  /** The chapters of its problems whose lesson is not published, by problem id. */
  readonly chapters: ReadonlyMap<string, string>;
}

function moduleOf(modules: readonly CurriculumModule[], module: TrackModule, lessons: readonly string[]): CurriculumModule | undefined {
  for (const slug of lessons) {
    const found = modules.find((m) => m.chapters.includes(slug));
    if (found !== undefined) return found;
  }
  return modules.find((m) => m.title_en === module.title) ?? modules.find((m) => m.title === module.title);
}

/** Each module of a curriculum's track that is one of the curriculum's, by its row's id. */
export function curriculumPlaces(track: Track, lessons: ReadonlyMap<string, LessonBrief>): ReadonlyMap<string, ModulePlace> {
  const curriculum = CURRICULA[track.slug]?.stages.flatMap((s) => s.modules) ?? [];
  const out = new Map<string, ModulePlace>();
  if (curriculum.length === 0) return out;
  for (const module of track.modules) {
    const written = module.items.flatMap((i) => {
      const slug = i.lessonId === null ? undefined : lessons.get(i.lessonId)?.slug;
      return slug === undefined ? [] : [{ slug, place: i.place ?? null }];
    });
    const own = moduleOf(curriculum, module, written.map((l) => l.slug));
    if (own === undefined) continue;
    const inSteps = written.every((l) => l.place === null || !own.chapters.includes(l.slug) || l.place === own.chapters.indexOf(l.slug) * CHAPTER_STEP);
    const published = new Set(written.map((l) => l.slug));
    const chapters = new Map<string, string>();
    for (const i of inSteps ? module.items : []) {
      const chapter = i.problemId === null || i.place == null ? undefined : own.chapters[Math.floor(i.place / CHAPTER_STEP)];
      if (chapter !== undefined && !published.has(chapter)) chapters.set(i.problemId!, chapter);
    }
    out.set(module.id, { slug: own.slug, chapters });
  }
  return out;
}
