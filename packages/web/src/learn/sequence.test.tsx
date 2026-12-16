import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import type { TrackItem } from "../practice/client.ts";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { DSA, fakeApi, SITE } from "./fake-api.tsx";
import { sequenceIn, useSequence } from "./sequence.ts";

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
});
