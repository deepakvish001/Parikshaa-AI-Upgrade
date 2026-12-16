import { LAUNCH_COURSES } from "@parikshaa/core/browser";
import type { CodeLang } from "./code-language.ts";
import { langOfCourse } from "./launch.ts";

/**
 * What the shell and the workspace need to know of a course by its slug, without loading the courses themselves (TP1
 * S0c; L2a: backed by the catalog). The site's catalog as this device last read it answers (catalog.ts
 * `useCatalogIndex` keeps a copy of every answer); before any, the built-in catalog's courses (core `LAUNCH_COURSES`,
 * what the API serves a site with no catalog of its own), and a slug's ending for its language.
 */

/** Where this device keeps the last catalog it read for a site (catalog.ts writes it). */
export const catalogKey = (site: string): string => `parikshaa.learn.catalog.${site}`;

/** What a course's slug may be (core CATALOG_SLUG; launch.ts `courseFromAddress` reads it so). */
const SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

type Courses = ReadonlyMap<string, CodeLang | null>;

const asCode = (lang: unknown): CodeLang | null => (lang === "cpp" || lang === "java" ? lang : null);

/** The built-in catalog's courses: what is known before the site's catalog has been read on this device. */
const BUILT_IN: Courses = new Map(LAUNCH_COURSES.map((c) => [c.slug, asCode(c.codeLang)]));

/** The last kept copy read, so a page that asks many times parses it once. */
let parsed: { readonly raw: string; readonly courses: Courses | null } | null = null;

/** The site's courses as this device last read them (the site from the address, /practice/<site>/…); null for none kept. */
function keptCourses(): Courses | null {
  const site = typeof window === "undefined" ? undefined : /^\/practice\/([^/]+)/.exec(window.location.pathname)?.[1];
  if (site === undefined) return null;
  let raw: string | null;
  try {
    raw = localStorage.getItem(catalogKey(decodeURIComponent(site)));
  } catch {
    return null;
  }
  if (raw === null) return null;
  if (parsed?.raw !== raw) {
    let courses: Courses | null = null;
    try {
      const index = JSON.parse(raw) as { readonly courses?: unknown };
      if (Array.isArray(index.courses)) {
        courses = new Map(
          index.courses.flatMap((c: unknown) => {
            const slug = typeof c === "object" && c !== null ? (c as { readonly slug?: unknown }).slug : undefined;
            return typeof slug === "string" ? [[slug, asCode((c as { readonly codeLang?: unknown }).codeLang)] as const] : [];
          }),
        );
      }
    } catch {
      courses = null;
    }
    parsed = { raw, courses };
  }
  return parsed.courses;
}

/** Whether `id` names a course: one of the site's catalog as last read here, else of the built-in one (the shell's way back from a problem opened in one). */
export function courseIdValid(id: string | null): id is string {
  return id !== null && SLUG.test(id) && (keptCourses() ?? BUILT_IN).has(id);
}

/** A course's one code language: the catalog's (the site's as last read here, else the built-in one), else from its slug (`cpp`, `java`, `…-cpp`, `…-java`), null for none. */
export function codeLangOf(id: string | null): CodeLang | null {
  const courses = keptCourses() ?? BUILT_IN;
  if (id !== null && courses.has(id)) return courses.get(id) ?? null;
  return langOfCourse(id);
}
