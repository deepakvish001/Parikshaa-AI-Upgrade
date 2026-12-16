import type { CodeLang } from "./code-language.ts";
import { COURSE_IDS, langOfCourse } from "./launch.ts";

/**
 * What the shell and the workspace need to know of a course by its id, without loading the courses themselves (TP1
 * S0c; catalog.ts re-exports both). Lane L2a backs them with the catalog the shell has read (`useCatalog`), keeping the
 * signatures.
 */

/** Whether `id` names a course of the catalog (the shell's way back from a problem opened in one). */
export function courseIdValid(id: string | null): id is string {
  return id !== null && COURSE_IDS.includes(id);
}

/**
 * A course's one code language: read from its slug (`cpp`, `java`, `…-cpp`, `…-java`; catalog.test.ts pins it to
 * every built-in course's `codeLang`), null for none.
 */
export function codeLangOf(id: string | null): CodeLang | null {
  return langOfCourse(id);
}
