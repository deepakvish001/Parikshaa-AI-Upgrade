import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider, SEARCH_DEBOUNCE_MS, useCatalog, useLearnData, useCounts, useCourseDetail, useHub, usePredict, useProblem, useProgress, useReaction, useSearch, useSheet, useSolutions, useTopics } from "./data.tsx";
import { fakeApi, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { CATALOG, COUNTS_BELOW, PROGRESS, SHEET, SOLUTIONS, TOPICS } from "./fixtures-tp1.ts";
import { chooseTextLang } from "./text-lang.ts";

/**
 * TP1's client and hooks (S0b) against the fake API's default TP1 routes (fixtures-tp1.ts): every lane's screen reads
 * through these, so their keys, reading language and sessions are pinned here.
 */

let api: FakeApi;

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}`);
  api = fakeApi();
});

afterEach(() => {
  vi.useRealTimers();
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

const paths = () => api.calls.map((c) => `${c.method} ${c.path}`);

describe("the catalog's hooks", () => {
  it("read the catalog, a hub, a course and a sheet in the reading language, signed in or not", async () => {
    const { result } = renderHook(() => ({ catalog: useCatalog(), hub: useHub("learn"), course: useCourseDetail("track-cpp"), sheet: useSheet("dsa-cp") }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.sheet.data?.slug).toBe("dsa-cp"));
    await waitFor(() => expect(result.current.catalog.data?.default).toBe(CATALOG.default));
    expect(result.current.hub.data?.roadmap?.steps).toHaveLength(3);
    expect(result.current.course.data?.sections[0]?.stage).toBe("S0");
    expect(result.current.sheet.data?.sections.flatMap((s) => s.subsections)).toHaveLength(4);
    expect(result.current.sheet.data?.levels.map((l) => l.label)).toEqual(SHEET.levels.map((l) => l.label));
    expect(paths()).toEqual(expect.arrayContaining(["GET /practice/demo/catalog", "GET /practice/demo/catalog/hubs/learn", "GET /practice/demo/catalog/courses/track-cpp", "GET /practice/demo/catalog/sheets/dsa-cp"]));
    expect(api.calls.every((c) => c.auth === null)).toBe(true);
  });

  it("ask for the sheets in the learner's code language when it is given", async () => {
    const { result } = renderHook(() => ({ catalog: useCatalog("java"), hub: useHub("learn", undefined, "java"), sheet: useSheet("dsa-cp", "java") }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.sheet.data?.slug).toBe("dsa-cp"));
    await waitFor(() => expect(result.current.hub.data).toBeDefined());
    await waitFor(() => expect(result.current.catalog.data).toBeDefined());
    const urls = vi.mocked(fetch).mock.calls.map(([input]) => new URL(String(input), "http://localhost"));
    expect(urls.map((u) => [u.pathname, u.searchParams.get("lang")])).toEqual([
      ["/api/practice/demo/catalog", "java"],
      ["/api/practice/demo/catalog/hubs/learn", "java"],
      ["/api/practice/demo/catalog/sheets/dsa-cp", "java"],
    ]);
  });

  it("read nothing without a slug, and the Hinglish when it is chosen", async () => {
    chooseTextLang("hi-Latn");
    const { result } = renderHook(() => ({ catalog: useCatalog(), sheet: useSheet(null) }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.catalog.data?.courses[0]?.title).toBe("C++, DSA aur CP"));
    expect(result.current.sheet.fetchStatus).toBe("idle");
    expect(paths()).toEqual(["GET /practice/demo/catalog"]);
  });
});

describe("search", () => {
  it("asks after the typing stops, keeps the last answer while the next comes, and asks nothing for an empty box", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const { result, rerender } = renderHook(({ q }: { q: string }) => useSearch(q, ["problem", "lesson"]), { wrapper: wrapper(), initialProps: { q: "" } });
    await act(async () => vi.advanceTimersByTimeAsync(SEARCH_DEBOUNCE_MS * 2));
    expect(paths()).toEqual([]);
    rerender({ q: "s" });
    rerender({ q: "su" });
    rerender({ q: "sum" });
    await act(async () => vi.advanceTimersByTimeAsync(SEARCH_DEBOUNCE_MS + 10));
    await waitFor(() => expect(result.current.data?.q).toBe("sum"));
    expect(paths()).toEqual(["GET /practice/demo/search"]);
    rerender({ q: "sums" });
    expect(result.current.data?.q).toBe("sum");
    await act(async () => vi.advanceTimersByTimeAsync(SEARCH_DEBOUNCE_MS + 10));
    await waitFor(() => expect(result.current.data?.q).toBe("sums"));
    expect(api.calls).toHaveLength(2);
  });
});

describe("the dashboard's and the problem page's hooks", () => {
  it("read the public counts and topics signed out, the progress only signed in", async () => {
    const out = renderHook(() => ({ counts: useCounts(), topics: useTopics(), progress: useProgress() }), { wrapper: wrapper() });
    await waitFor(() => expect(out.result.current.counts.data).toEqual(COUNTS_BELOW));
    await waitFor(() => expect(out.result.current.topics.data).toEqual(TOPICS));
    expect(out.result.current.progress.fetchStatus).toBe("idle");
    out.unmount();
    localStorage.setItem(SESSION, "pl_good");
    const signed = renderHook(() => useProgress(), { wrapper: wrapper() });
    await waitFor(() => expect(signed.result.current.data?.bySubject).toEqual(PROGRESS.bySubject));
  });

  it("read a problem's extras and its peer solutions, check a predict answer, and read the problem again after a like", async () => {
    localStorage.setItem(SESSION, "pl_good");
    const { result } = renderHook(() => ({ problem: useProblem("two-sum"), solutions: useSolutions("two-sum"), predict: usePredict("two-sum"), react: useReaction("problem", "two-sum") }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.problem.data?.hintCount).toBe(2));
    expect(result.current.problem.data?.predict?.options).toHaveLength(4);
    await waitFor(() => expect(result.current.solutions.data).toEqual(SOLUTIONS));
    const answer = await act(async () => result.current.predict.mutateAsync(1));
    expect(answer).toMatchObject({ correct: false, answer: 0 });
    expect(api.calls.find((c) => c.path.endsWith("/predict"))?.body).toEqual({ choice: 1 });
    const problemReads = () => paths().filter((p) => p === "GET /practice/demo/problems/two-sum").length;
    const before = problemReads();
    await act(async () => {
      await result.current.react.mutateAsync(1);
    });
    expect(api.calls.find((c) => c.method === "PUT")).toMatchObject({ path: "/practice/demo/problems/two-sum/reaction", body: { value: 1 }, auth: "Bearer pl_good" });
    await waitFor(() => expect(problemReads()).toBeGreaterThan(before));
  });

  it("answer a lesson's reaction, listing a solution and taking it down from the default fakes", async () => {
    const { result } = renderHook(() => ({ react: useReaction("lesson", "how-to-learn-coding"), data: useLearnData() }), { wrapper: wrapper() });
    expect(await act(async () => result.current.react.mutateAsync(-1))).toEqual({ up: null, mine: -1 });
    expect(await result.current.data.client.shareSolution("two-sum", "sub-1")).toEqual(SOLUTIONS.solutions[0]);
    await result.current.data.client.deleteSolution("two-sum", "share-000002");
    expect(paths()).toEqual(
      expect.arrayContaining(["PUT /practice/demo/lessons/how-to-learn-coding/reaction", "POST /practice/demo/problems/two-sum/solutions", "DELETE /practice/demo/problems/two-sum/solutions/share-000002"]),
    );
    expect(api.calls.find((c) => c.method === "POST")?.body).toEqual({ submissionId: "sub-1" });
  });
});
