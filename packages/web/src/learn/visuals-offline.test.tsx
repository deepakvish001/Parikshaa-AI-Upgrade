import { onlineManager, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { visualOf } from "./fake-api.tsx";
import { LV, RichSourcesProvider, RichText, type RichSources } from "./visuals.tsx";

/**
 * The player's chunk fetched with no network (visuals.tsx `CHUNK`): the dry run says it plays once back online, not
 * that it failed, and comes by itself once the network is back, with no "Try again". In a file of its own: the chunk's
 * first fetch here fails (`gate`), as a browser's does offline.
 */

const gate = vi.hoisted(() => ({ fail: true, tries: 0 }));
vi.mock("@parikshaa/brand/dryrun", async (importOriginal) => {
  gate.tries++;
  if (gate.fail) throw new TypeError("Failed to fetch dynamically imported module");
  return importOriginal();
});

const DOC = DRY_RUN_FIXTURES.pair;
const PAIR = visualOf("pair-dry-run", DOC);
const en = (tri: readonly [string, string, string]) => tri[0];

beforeEach(() => {
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify({ key: PAIR.key, kind: PAIR.kind, source: PAIR.source, hash: PAIR.hash, doc: DOC }), { status: 200, headers: { "content-type": "application/json" } })),
  );
});
afterEach(() => {
  onlineManager.setOnline(true);
  vi.unstubAllGlobals();
});

const learn: LearnState = {
  site: "demo",
  lang: "en",
  t: (tri) => tri[0],
  theme: "dark",
  setTheme: () => undefined,
  href: (id) => `/practice/demo/${id}`,
  go: () => undefined,
  openSahayak: () => undefined,
  setHere: () => undefined,
  notify: () => undefined,
};
const LESSON: RichSources = { owner: { kind: "lesson", slug: "two-pointers" }, visuals: [PAIR], media: [], lang: "en" };

it("waits for the network when the player's chunk could not be fetched offline, and plays once it is back", async () => {
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <LearnProvider value={learn}>
        <LearnDataProvider site="demo">
          <RichSourcesProvider value={LESSON}>
            <RichText source="[[visual:pair-dry-run]]" />
          </RichSourcesProvider>
        </LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>,
  );
  const box = screen.getByRole("figure", { name: en(LV.label) });
  act(() => onlineManager.setOnline(false));
  await vi.waitFor(() => expect(gate.tries).toBe(1));
  await vi.waitFor(() => expect(box).toHaveAttribute("data-visual-state", "offline"));
  expect(box).toHaveTextContent(en(LV.offline));
  expect(screen.queryByRole("alert")).toBeNull();
  gate.fail = false;
  act(() => onlineManager.setOnline(true));
  expect(await screen.findByRole("group", { name: /Two pointers on a = / }, { timeout: 4000 })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: en(LV.retry) })).toBeNull();
});
