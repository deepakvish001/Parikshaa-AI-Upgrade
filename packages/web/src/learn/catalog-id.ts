import { useEffect } from "react";
import { LAUNCH_COURSES, type CatalogIndex } from "@parikshaa/core/browser";
import type { CodeLang } from "./code-language.ts";
import { useCatalogWhen, useLearnData } from "./data.tsx";
import { langOfCourse } from "./launch.ts";

/**
 * What the shell and the workspace need to know of a course by its slug, without loading the courses themselves (TP1
 * S0c; L2a: backed by the catalog). The site's catalog as this device last read it answers (catalog.ts
 * `useCatalogIndex` keeps a copy of every answer); before any, the built-in catalog's courses (core `LAUNCH_COURSES`,
 * what the API serves a site with no catalog of its own), and a slug's ending for its language.
 */

/** Where this device keeps the last catalog it read for a site (catalog.ts writes it). */
export const catalogKey = (site: string): string => `parikshaa.learn.catalog.${site}`;

/**
 * The catalog without the learner's own data (each card's `progress`), as this device keeps it: the copy is the site's,
 * shared by whoever uses the device, so a signed-out visitor or the next learner never sees another's progress.
 */
export function withoutLearner(index: CatalogIndex): CatalogIndex {
  return {
    ...index,
    courses: index.courses.map((c) => (c.progress === null ? c : { ...c, progress: null })),
    sheets: index.sheets.map((s) => (s.progress === null ? s : { ...s, progress: null })),
  };
}

/** Keep a site's catalog on this device for the next visit and the shell's checks (without the learner's data). */
export function keepCatalog(site: string, index: CatalogIndex): void {
  try {
    localStorage.setItem(catalogKey(site), JSON.stringify(withoutLearner(index)));
  } catch {
    // Not kept: the next visit waits for the site's answer.
  }
}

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

/**
 * Whether `id` names one of the site's courses, for the shell's way back from a problem opened in a course. First what
 * this device knows (`courseIdValid`); when that has no copy of the site's catalog, or its copy lacks a slug-shaped
 * `id` (a course added since, or a site that replaced the built-in courses), it reads the catalog, keeps the answer,
 * and the answer decides. Until it comes, what the device knows.
 */
export function useCourseIdValid(id: string | null): boolean {
  const { site } = useLearnData();
  const known = courseIdValid(id);
  const ask = id !== null && SLUG.test(id) && (!known || keptCourses() === null);
  const query = useCatalogWhen(ask);
  const fresh = ask && !query.isPlaceholderData ? query.data : undefined;
  useEffect(() => {
    if (fresh !== undefined) keepCatalog(site, fresh);
  }, [fresh, site]);
  if (fresh === undefined) return known;
  return fresh.courses.some((c) => c.slug === id);
}

/** A course's one code language: the catalog's (the site's as last read here, else the built-in one), else from its slug (`cpp`, `java`, `…-cpp`, `…-java`), null for none. */
export function codeLangOf(id: string | null): CodeLang | null {
  const courses = keptCourses() ?? BUILT_IN;
  if (id !== null && courses.has(id)) return courses.get(id) ?? null;
  return langOfCourse(id);
}
