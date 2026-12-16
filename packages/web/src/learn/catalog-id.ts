import type { CodeLang } from "./code-language.ts";
import { langOfCourse } from "./launch.ts";

/**
 * What the shell and the workspace need to know of a course by its slug, without loading the courses themselves (TP1
 * S0c; L2a: backed by the catalog once Learn has read it). Before then a slug is checked by its shape only, and a
 * course's code language read from its slug; once a page has read the catalog (catalog.ts `useCatalogIndex`), the
 * catalog's own courses and code languages answer.
 */

/** What a course's slug may be (core CATALOG_SLUG; launch.ts `courseFromAddress` reads it so). */
const SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

/** The catalog's courses and their code languages, once read on this page; null before. */
let known: ReadonlyMap<string, CodeLang | null> | null = null;

/** What catalog.ts tells this file when the catalog comes: every course's slug, with its one code language (null: every one). */
export function knowCourses(courses: readonly { readonly slug: string; readonly codeLang: string | null }[]): void {
  known = new Map(courses.map((c) => [c.slug, c.codeLang === "cpp" || c.codeLang === "java" ? c.codeLang : null]));
}

/** Forget what was read (tests; a new site). */
export function forgetCourses(): void {
  known = null;
}

/** Whether `id` names a course: one of the catalog's once it is read, else any slug of a course's shape (the shell's way back from a problem opened in one). */
export function courseIdValid(id: string | null): id is string {
  if (id === null || !SLUG.test(id)) return false;
  return known === null || known.has(id);
}

/** A course's one code language: the catalog's once read, else from its slug (`cpp`, `java`, `…-cpp`, `…-java`), null for none. */
export function codeLangOf(id: string | null): CodeLang | null {
  if (id !== null && known?.has(id) === true) return known.get(id) ?? null;
  return langOfCourse(id);
}
