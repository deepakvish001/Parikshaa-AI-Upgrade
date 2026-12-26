import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProblemRun } from "../practice/client.ts";
import { LearnProvider, type LearnState } from "./context.tsx";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { PROBLEM_EXTRAS } from "./fixtures-tp1.ts";
import { clockOf, RunClock } from "./run-clock.tsx";

/** The clock of a run of a past contest on its problems' pages (TP6): the server's time, what is said and when, its end, and the way back. */

const NOW = Date.parse("2026-12-20T10:00:00.000Z");
const iso = (seconds: number) => new Date(NOW + seconds * 1000).toISOString();
const RUN: ProblemRun = { id: "r1", kind: "proctored", slug: "december-cup", title: "December Cup", letter: "B", endsAt: iso(41 * 60 + 7), now: iso(0), ahead: 0 };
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
const client = new QueryClient();
const bar = (run: ProblemRun | null | undefined) => (
  <QueryClientProvider client={client}>
    <LearnProvider value={learn}>
      <RunClock slug="two-sum" run={run} />
    </LearnProvider>
  </QueryClientProvider>
);
const pass = (seconds: number) => act(() => vi.advanceTimersByTime(seconds * 1000));
const time = () => screen.getByRole("timer", { name: "Time left" }).textContent;

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("a contest run's clock", () => {
  beforeEach(() => void vi.useFakeTimers({ now: NOW }));

  it("names the contest and the problem, counts down, and leads back to the contest", async () => {
    const { container } = render(bar(RUN));
    const region = screen.getByRole("region", { name: "Your contest clock" });
    expect(region).toHaveTextContent("December Cup");
    expect(region).toHaveTextContent("Problem B");
    expect(time()).toBe("41:07");
    pass(8);
    expect(time()).toBe("40:59");
    expect(screen.getByRole("link", { name: "Back to the contest" })).toHaveAttribute("href", `/practice/${SITE}/contest/december-cup/practice`);
    vi.useRealTimers();
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false }, region: { enabled: false } }, resultTypes: ["violations"] });
    expect(result.violations.map((v) => v.id)).toEqual([]);
  });

  it("goes to a practice contest's own page", () => {
    render(bar({ ...RUN, kind: "practice", slug: "weekly-13" }));
    expect(screen.getByRole("link", { name: "Back to the contest" })).toHaveAttribute("href", `/practice/${SITE}/contest/practice/weekly-13`);
  });

  it("counts by the server's clock, whatever the device's says", () => {
    render(bar({ ...RUN, ahead: 5 * 60_000 }));
    expect(time()).toBe("36:07");
  });

  it("tells a screen reader at 10, 5 and 1 minutes, never each second", () => {
    render(bar({ ...RUN, endsAt: iso(603) }));
    const status = screen.getByRole("status");
    // A timer is not a live region: nothing is read out as it counts.
    expect(screen.getByRole("timer")).not.toHaveAttribute("aria-live");
    pass(2);
    expect(status.textContent).toBe("");
    pass(1);
    expect(status).toHaveTextContent("10 minutes left");
    // Not left standing: "10 minutes left" would be read at 7.
    pass(9);
    expect(status.textContent).toBe("");
    pass(291);
    expect(status).toHaveTextContent("5 minutes left");
    pass(240);
    expect(status).toHaveTextContent("1 minute left");
  });

  it("ends at zero and says what that means", () => {
    render(bar({ ...RUN, endsAt: iso(2) }));
    expect(time()).toBe("0:02");
    pass(2);
    expect(screen.queryByRole("timer")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Time is up. What you submit now does not count in it.");
    expect(screen.getByRole("link", { name: "See how it went" })).toBeInTheDocument();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("says a run ended elsewhere is over, and shows nothing where there never was one", () => {
    const seen = render(bar(RUN));
    // Not read just now is not ended.
    seen.rerender(bar(undefined));
    expect(time()).toBe("41:07");
    seen.rerender(bar(null));
    expect(screen.getByRole("status")).toHaveTextContent("This run has ended. What you submit now does not count in it.");
    // Taken again: the new one's clock.
    seen.rerender(bar({ ...RUN, id: "r2" }));
    expect(time()).toBe("41:07");
    seen.unmount();
    expect(render(bar(null)).container).toBeEmptyDOMElement();
  });

  it("writes hours only when there are any", () => {
    expect([59, 600, 3600, 3725].map(clockOf)).toEqual(["0:59", "10:00", "1:00:00", "1:02:05"]);
  });
});

describe("the problem's page", () => {
  let api: FakeApi;
  /** The first test to open the page waits for its code to be read as well: over a second on a busy machine. */
  const COMES = { timeout: 10_000 };
  const PROBLEM = "GET /practice/demo/problems/two-sum";
  const show = (run: ProblemRun | null | undefined) => {
    api.routes[PROBLEM] = () => ({ body: { ...PROBLEM_EXTRAS, ...(run === undefined ? {} : { run }) } });
  };
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(SESSION, "pl_good");
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    window.history.replaceState(null, "", `/practice/${SITE}/problems/two-sum`);
    api = fakeApi();
  });
  // The answer's clock is five minutes ahead of this device's, whatever the hour.
  const ahead = (minutesLeft: number) => ({ now: new Date(Date.now() + 5 * 60_000).toISOString(), endsAt: new Date(Date.now() + (5 + minutesLeft) * 60_000).toISOString() });

  it("has the clock from the problem's own answer, and asks nothing more for it", async () => {
    const { ahead: _, ...run } = RUN;
    show({ ...run, ...ahead(30) });
    renderLearn();
    const region = await screen.findByRole("region", { name: "Your contest clock" }, COMES);
    expect(within(region).getByRole("timer")).toHaveTextContent(/^(30:00|29:5\d)$/);
    expect(api.calls.some((c) => c.path.includes("contest-runs"))).toBe(false);

    // The clock is on the page a moment before it listens for the tab: a learner is never that quick, a busy test machine is.
    await act(async () => undefined);
    // Ended in the contest's tab: known when the learner comes back to this one.
    show(null);
    act(() => void fireEvent(document, new Event("visibilitychange")));
    await waitFor(() => expect(within(region).getByRole("status")).toHaveTextContent("This run has ended."));
  });

  it("does not give time back from a copy the device kept: a laptop opened before its network is", async () => {
    const { ahead: _, ...run } = RUN;
    const live = { ...run, ...ahead(30) };
    show(live);
    renderLearn();
    const region = await screen.findByRole("region", { name: "Your contest clock" }, COMES);
    // Twenty minutes on, the service worker answers with what it kept (sw.js).
    const later = Date.now() + 20 * 60_000;
    vi.spyOn(Date, "now").mockImplementation(() => later);
    api.routes[PROBLEM] = () => ({ body: { ...PROBLEM_EXTRAS, title: "Two sum, kept", run: live }, headers: { "x-parikshaa-kept": "1" } });
    act(() => void fireEvent(document, new Event("visibilitychange")));
    expect((await screen.findAllByText("Two sum, kept")).length).toBeGreaterThan(0);
    expect(within(region).getByRole("timer")).toHaveTextContent(/^(10:00|9:5\d)$/);
  });

  it("has none without a run", async () => {
    show(null);
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Your contest clock" })).toBeNull();
  });
});
