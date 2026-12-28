import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { catalogKey, codeLangOf, courseIdValid, trackOf, useCatalogIndex, useCourseDef, useCourseIdValid } from "./catalog.ts";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { fakeApi, SITE, type FakeApi } from "./fake-api.tsx";
import { COURSE_SLUGS, launchCatalog } from "./fixtures-courses.ts";
import { CATALOG } from "./fixtures-tp1.ts";
import { LAUNCH_TRACK } from "./launch.ts";

/**
 * The catalog facade (TP1 S0c; L2a backs it with the API): the site's catalog with this device's last copy while it
 * comes, a course with its stages from its page, and what the shell knows of a course's slug before and after.
 */

let api: FakeApi;

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}`);
  api = fakeApi();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const learn: LearnState = {
  site: SITE,
  lang: "en",
  t: (tri) => tri[0],
  theme: "dark",
  setTheme: () => undefined,
  href: (id) => `/practice/${SITE}/${id}`,
  go: () => undefined,
  openSahayak: () => undefined,
  setHere: () => undefined,
  notify: () => undefined,
};

function wrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={learn}>
        <LearnDataProvider site={SITE}>{children}</LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>
  );
}

describe("the catalog facade", () => {
  it("reads the site's catalog, keeps it for the next visit, where the shell reads its courses", async () => {
    // Before: the built-in catalog's courses (the API's default), a language from a slug's ending.
    expect(courseIdValid("cp-java")).toBe(true);
    expect(courseIdValid("rust-basics")).toBe(false);
    expect(courseIdValid("Rust")).toBe(false);
    expect(courseIdValid(null)).toBe(false);
    expect(codeLangOf("graphs-java")).toBe("java");
    expect(codeLangOf("cp-java")).toBe("java");
    const { result } = renderHook(() => useCatalogIndex(), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.index?.default).toBe(CATALOG.default));
    expect(result.current.kept).toBe(false);
    expect(JSON.parse(localStorage.getItem(catalogKey(SITE)) ?? "null")).toMatchObject({ default: CATALOG.default });
    // After: the catalog's courses only, each with its own language.
    for (const c of CATALOG.courses) expect(courseIdValid(c.slug), c.slug).toBe(true);
    expect(courseIdValid("cp-java")).toBe(false);
    expect(codeLangOf("cpp")).toBe("cpp");
    expect(codeLangOf("graphs-java")).toBe("java");
  });

  it("shows this device's last copy while the site's answer comes, then the answer", async () => {
    const kept = launchCatalog();
    localStorage.setItem(catalogKey(SITE), JSON.stringify(kept));
    let release: () => void = () => undefined;
    const answered = new Promise<void>((resolve) => {
      release = resolve;
    });
    api.routes["GET /practice/demo/catalog"] = async () => {
      await answered;
      return { body: CATALOG };
    };
    const { result } = renderHook(() => useCatalogIndex(), { wrapper: wrapper() });
    expect(result.current.index?.courses).toHaveLength(COURSE_SLUGS.length);
    expect(result.current.kept).toBe(true);
    release();
    await waitFor(() => expect(result.current.kept).toBe(false));
    expect(result.current.index?.courses).toHaveLength(CATALOG.courses.length);
  });

  it("ignores a kept copy it cannot read, and the shell then knows the built-in courses", async () => {
    localStorage.setItem(catalogKey(SITE), "{not json");
    expect(courseIdValid("cp-java")).toBe(true);
    const { result } = renderHook(() => useCatalogIndex(), { wrapper: wrapper() });
    expect(result.current.index).toBeUndefined();
    await waitFor(() => expect(result.current.index).toBeDefined());
  });

  it("gives a course with its stages from its page, once the catalog says where it sits among the track's courses", async () => {
    const { result } = renderHook(() => ({ cpp: useCourseDef("cpp"), track: useCourseDef("track-cpp"), none: useCourseDef(null) }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.cpp).toBeDefined());
    await waitFor(() => expect(result.current.track).toBeDefined());
    expect(result.current.cpp?.stages.map((s) => s.id)).toEqual(["S0", "S1", "S2", "S3"]);
    expect([result.current.cpp?.lang, result.current.cpp?.everyStage, result.current.track?.everyStage]).toEqual(["cpp", false, true]);
    expect(result.current.none).toBeUndefined();
    expect(api.calls.map((c) => c.path)).toEqual(expect.arrayContaining(["/practice/demo/catalog/courses/cpp", "/practice/demo/catalog/courses/track-cpp", "/practice/demo/catalog"]));
  });

  it("gives no course for a slug the catalog does not have", async () => {
    const { result } = renderHook(() => useCourseDef("rust"), { wrapper: wrapper() });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/catalog/courses/rust")).toBe(true));
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(result.current).toBeUndefined();
  });

  it("gives the track a course is a view of, the launch track without one", () => {
    expect(trackOf({ track: "sql" })).toBe("sql");
    expect(trackOf(null)).toBe(LAUNCH_TRACK);
    expect(trackOf(undefined)).toBe(LAUNCH_TRACK);
  });

  it("keeps no learner's progress on the device, so the next visitor sees none while the answer comes", async () => {
    const mine = { ...CATALOG, courses: CATALOG.courses.map((c) => ({ ...c, progress: { done: 9, total: 25 } })), sheets: CATALOG.sheets.map((c) => ({ ...c, progress: { done: 3, total: 10 } })) };
    api.routes["GET /practice/demo/catalog"] = () => ({ body: mine });
    const first = renderHook(() => useCatalogIndex(), { wrapper: wrapper() });
    await waitFor(() => expect(first.result.current.index?.courses[0]?.progress).toEqual({ done: 9, total: 25 }));
    await waitFor(() => expect(localStorage.getItem(catalogKey(SITE))).not.toBeNull());
    const kept = JSON.parse(localStorage.getItem(catalogKey(SITE)) ?? "null") as typeof CATALOG;
    expect([...kept.courses, ...kept.sheets].map((c) => c.progress)).toEqual([...mine.courses, ...mine.sheets].map(() => null));
    expect(kept.courses.map((c) => c.slug)).toEqual(CATALOG.courses.map((c) => c.slug));
    first.unmount();
    // Signed out on the same device, the site not answering yet: the kept copy shows, with no one's progress.
    api.routes["GET /practice/demo/catalog"] = () => new Promise(() => undefined);
    const next = renderHook(() => useCatalogIndex(), { wrapper: wrapper() });
    expect(next.result.current.kept).toBe(true);
    expect(next.result.current.index?.courses.map((c) => c.progress)).toEqual(CATALOG.courses.map(() => null));
  });

  it("drops the progress from a copy kept before copies left it out", () => {
    const old = { ...CATALOG, courses: CATALOG.courses.map((c) => ({ ...c, progress: { done: 1, total: 2 } })), sheets: CATALOG.sheets.map((c) => ({ ...c, progress: { done: 1, total: 2 } })) };
    localStorage.setItem(catalogKey(SITE), JSON.stringify(old));
    api.routes["GET /practice/demo/catalog"] = () => new Promise(() => undefined);
    const { result } = renderHook(() => useCatalogIndex(), { wrapper: wrapper() });
    expect([...(result.current.index?.courses ?? []), ...(result.current.index?.sheets ?? [])].map((c) => c.progress)).toEqual([...old.courses, ...old.sheets].map(() => null));
  });

  it("checks a ?course= this device's copy does not know against the site's catalog, and keeps the answer", async () => {
    // The device's copy is from before the staff added a course.
    const before = { ...CATALOG, courses: CATALOG.courses.filter((c) => c.slug !== "cpp") };
    localStorage.setItem(catalogKey(SITE), JSON.stringify(before));
    expect(courseIdValid("cpp")).toBe(false);
    const { result } = renderHook(() => ({ added: useCourseIdValid("cpp"), known: useCourseIdValid("track-cpp") }), { wrapper: wrapper() });
    expect(result.current).toEqual({ added: false, known: true });
    await waitFor(() => expect(result.current.added).toBe(true));
    expect(result.current.known).toBe(true);
    expect(courseIdValid("cpp")).toBe(true);
  });

  it("with no copy on the device, lets the site's catalog overrule the built-in courses", async () => {
    // A site whose catalog replaced the built-in courses: `cp-java` is built in, but not the site's.
    expect(courseIdValid("cp-java")).toBe(true);
    const { result } = renderHook(() => ({ builtIn: useCourseIdValid("cp-java"), site: useCourseIdValid("cpp"), none: useCourseIdValid("nope-java"), bad: useCourseIdValid("Rust"), empty: useCourseIdValid(null) }), {
      wrapper: wrapper(),
    });
    expect(result.current).toEqual({ builtIn: true, site: true, none: false, bad: false, empty: false });
    await waitFor(() => expect(result.current.builtIn).toBe(false));
    expect(result.current).toEqual({ builtIn: false, site: true, none: false, bad: false, empty: false });
  });

  it("keeps to what the device knows when the site's catalog cannot be read", async () => {
    api.routes["GET /practice/demo/catalog"] = () => ({ status: 500, body: { error: "down" } });
    const { result } = renderHook(() => ({ builtIn: useCourseIdValid("cp-java"), other: useCourseIdValid("new-course") }), { wrapper: wrapper() });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/catalog")).toBe(true));
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(result.current).toEqual({ builtIn: true, other: false });
  });
});
