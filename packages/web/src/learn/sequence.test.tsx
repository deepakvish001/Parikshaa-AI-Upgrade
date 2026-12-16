import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import type { TrackItem } from "../practice/client.ts";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { DSA, fakeApi, SITE } from "./fake-api.tsx";
import { SHEET } from "./fixtures-tp1.ts";
import { pickUnsolved, problemReturnPath, sequenceFromAddress, sequenceIn, sheetItems, sheetSequenceIn, sheetStepPath, useSequence } from "./sequence.ts";

/** TP1 S0c: a lesson's or a problem's place in its order, for previous and next (lanes L2b, L3, L4b build on it). */

const items: readonly TrackItem[] = DSA.modules.flatMap((m) => m.items);

describe("sequenceIn", () => {
  it("gives the neighbours, the place and the size, each neighbour with where it opens", () => {
    const at = sequenceIn(items, { kind: "lesson", slug: "binary-search" }, "dsa", null);
    expect(at.index).toBe(2);
    expect(at.total).toBe(5);
    expect(at.prev?.item.slug).toBe("sort-colours");
    expect(at.prev?.path).toBe("problems/sort-colours");
    expect(at.next?.item.slug).toBe("pair-sum");
  });

  it("has no previous at the start, no next at the end, and keeps the course in the way there", () => {
    const first = sequenceIn(items, { kind: "lesson", slug: "stable-sorting" }, "dsa", "cpp");
    expect(first.prev).toBeNull();
    expect(first.next?.path).toBe("problems/sort-colours?course=cpp");
    const last = sequenceIn(items, { kind: "problem", slug: "bellman" }, "dsa", null);
    expect(last.next).toBeNull();
    expect(last.index).toBe(4);
  });

  it("opens a lesson neighbour in the track the order came from, not the launch track", () => {
    const at = sequenceIn(items, { kind: "problem", slug: "sort-colours" }, "dsa", null);
    expect(at.prev?.path).toBe("lessons/stable-sorting?track=dsa");
    const inSql = sequenceIn(items, { kind: "problem", slug: "pair-sum" }, "sql", "cpp");
    expect(inSql.prev?.path).toBe("lessons/binary-search?track=sql&course=cpp");
  });

  it("matches kind and slug both, and says when the item is not in the order", () => {
    expect(sequenceIn(items, { kind: "problem", slug: "binary-search" }, "dsa", null)).toEqual({ prev: null, next: null, index: null, total: 5 });
    expect(sequenceIn([], { kind: "lesson", slug: "x" }, "dsa", null)).toEqual({ prev: null, next: null, index: null, total: 0 });
  });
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

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return (
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={learn}>
        <LearnDataProvider site={SITE}>{children}</LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>
  );
}

describe("useSequence", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, "", `/practice/${SITE}`);
    fakeApi().routes["GET /practice/demo/tracks/dsa"] = () => ({ body: DSA });
  });

  it("reads the track the item was opened in, nothing until it loads", async () => {
    const { result } = renderHook(() => useSequence({ kind: "problem", slug: "pair-sum", track: "dsa" }), { wrapper });
    expect(result.current).toEqual({ prev: null, next: null, index: null, total: 0 });
    await waitFor(() => expect(result.current.index).toBe(3));
    expect(result.current.prev?.item.slug).toBe("binary-search");
    expect(result.current.prev?.path).toBe("lessons/binary-search?track=dsa");
    expect(result.current.next?.item.slug).toBe("bellman");
  });

  it("reads a sheet's order when the address names one (`?seq=`), each neighbour keeping it", async () => {
    window.history.replaceState(null, "", `/practice/${SITE}/problems/exact-output?seq=dsa-cp`);
    const { result } = renderHook(() => useSequence({ kind: "problem", slug: "exact-output" }), { wrapper });
    await waitFor(() => expect(result.current.index).toBe(2));
    expect(result.current.total).toBe(8);
    expect(result.current.prev?.path).toBe("problems/hello-world?seq=dsa-cp");
    expect(result.current.next?.path).toBe("problems/sum-two?seq=dsa-cp");
  });

  it("a place that says no sheet (`seq: null`) keeps the track's order whatever the address says", async () => {
    window.history.replaceState(null, "", `/practice/${SITE}/problems/pair-sum?seq=dsa-cp`);
    const { result } = renderHook(() => useSequence({ kind: "problem", slug: "pair-sum", track: "dsa", seq: null }), { wrapper });
    await waitFor(() => expect(result.current.index).toBe(3));
    expect(result.current.total).toBe(5);
  });
});

describe("a sheet's order (TP1 L2b, Focus mode)", () => {
  it("goes section by section, sub-section by sub-section", () => {
    expect(sheetItems(SHEET).map((i) => i.slug)).toEqual(["how-to-learn-coding", "hello-world", "exact-output", "sum-two", "range-sum", "subarray-k", "pair-sum", "trap-rain"]);
  });

  it("opens a neighbour in the sheet: a lesson with the sheet's track when it has one, a problem in its workspace", () => {
    expect(sheetStepPath({ kind: "lesson", slug: "intro" }, "dsa-cp", "dsa-cp")).toBe("lessons/intro?track=dsa-cp&seq=dsa-cp");
    expect(sheetStepPath({ kind: "lesson", slug: "intro" }, "picked", null)).toBe("lessons/intro?seq=picked");
    expect(sheetStepPath({ kind: "problem", slug: "two-sum" }, "picked", null)).toBe("problems/two-sum?seq=picked");
    const at = sheetSequenceIn(SHEET, { kind: "problem", slug: "hello-world" });
    expect(at.prev?.path).toBe("lessons/how-to-learn-coding?track=dsa-cp&seq=dsa-cp");
    expect(at.prev?.item.kind).toBe("lesson");
    // From one section into the next.
    const edge = sheetSequenceIn(SHEET, { kind: "problem", slug: "sum-two" });
    expect(edge.next?.item.slug).toBe("range-sum");
    expect(sheetSequenceIn(SHEET, { kind: "problem", slug: "nope" })).toEqual({ prev: null, next: null, index: null, total: 8 });
  });

  it("reads the sheet from the address only when it is a sheet's slug", () => {
    expect(sequenceFromAddress("?seq=dsa-cp&course=cpp")).toBe("dsa-cp");
    expect(sequenceFromAddress("?seq=Bad Slug")).toBeNull();
    expect(sequenceFromAddress("")).toBeNull();
  });

  it("picks a random item still to do: never done, solved or locked; none when nothing is left", () => {
    const items = sheetItems(SHEET);
    const left = items.filter((i) => i.status !== "done" && !i.locked).map((i) => i.slug);
    expect(left).toEqual(["exact-output", "sum-two", "subarray-k", "pair-sum"]);
    expect(pickUnsolved(items, () => 0)?.slug).toBe("exact-output");
    expect(pickUnsolved(items, () => 0.999)?.slug).toBe("pair-sum");
    expect(pickUnsolved([{ status: "solved" }, { status: "done" }, { status: null, locked: true }])).toBeNull();
  });
});

describe("problemReturnPath (where signing in on a problem comes back to)", () => {
  it("keeps the course, the track and the sheet the problem was opened in, and nothing else", () => {
    expect(problemReturnPath("two-sum", "")).toBe("problems/two-sum");
    expect(problemReturnPath("two-sum", "?track=dsa&learn_full=1")).toBe("problems/two-sum?track=dsa");
    expect(problemReturnPath("two-sum", "?course=track-cpp&seq=blind-75")).toBe("problems/two-sum?course=track-cpp&seq=blind-75");
    expect(problemReturnPath("two-sum", "?track=Bad%20One&seq=../x")).toBe("problems/two-sum");
  });
});
