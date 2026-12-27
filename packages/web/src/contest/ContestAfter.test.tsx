import { act, render, screen, waitFor, within } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import type { ContestAfterView, Run } from "./after-api.ts";
import { screenOfRoute } from "../learn/screens.ts";
import { ContestApp } from "./ContestApp.tsx";
import { contestRouteOf, inShell, shell } from "./routes.ts";
import { at, brief, fakeApi, renderApp, result, SESSION_KEY, setWidth, SITE, SLUG, violations, type Handler } from "./testing.tsx";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { visualDoc, visualOf } from "../learn/fake-api.tsx";
import { hideTags } from "../learn/hidden-tags.ts";
import { chooseTextLang, TEXT_KEY } from "../learn/text-lang.ts";

/** A contest once it is over (TP6): its problems and editorials, a run against its clock, its states; and a contest's page in Learn's shell. */

const NOW = Date.parse("2026-12-24T10:00:00.000Z");
const iso = (minutes: number) => new Date(NOW + minutes * 60_000).toISOString();
const run = (over: Partial<Run> = {}): Run => ({
  id: "r1",
  startedAt: iso(-10),
  endsAt: iso(50),
  finishedAt: null,
  scoring: "icpc",
  solved: 1,
  of: 2,
  penalty: 26,
  points: 100,
  place: null,
  problems: [
    { letter: "A", minute: 6, wrong: 1 },
    { letter: "B", minute: null, wrong: 0 },
  ],
  ...over,
});
const view = (over: Partial<ContestAfterView> = {}): ContestAfterView => ({
  kind: "proctored",
  slug: SLUG,
  title: "Weekly 13",
  startsAt: "2026-12-13T14:30:00.000Z",
  endsAt: "2026-12-13T15:30:00.000Z",
  minutes: 60,
  released: true,
  people: 180,
  took: true,
  problems: [
    { letter: "A", points: 100, title: "The lift", slug: "lift", difficulty: "easy", editorial: true, status: "solved", inContest: true },
    { letter: "B", points: 200, title: "The queue", slug: "queue", difficulty: "hard", editorial: false, status: null, inContest: false },
  ],
  runs: { closed: null, mine: [] },
  ...over,
});
const AFTER = `/practice/${SITE}/contest-after/proctored/${SLUG}`;
const show = (body: ContestAfterView, routes: Record<string, Handler> = {}) => {
  at(`contest/${SLUG}/practice`);
  const api = fakeApi({ [`GET ${AFTER}`]: () => ({ body }), ...routes });
  return { api, ...renderApp() };
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  shell.opened = false;
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  setWidth(1440);
  localStorage.setItem(SESSION_KEY, "pl_good");
  vi.useFakeTimers({ now: NOW, toFake: ["Date"], shouldAdvanceTime: true });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("a contest that is over", () => {
  it("does not say how hard a problem is to one who hides that", async () => {
    const seen = show(view());
    expect((await screen.findByText("A · The lift")).parentElement).toHaveTextContent("Easy");
    seen.unmount();
    hideTags({ hideDifficulty: true, hideCompanies: false });
    show(view());
    expect((await screen.findByText("A · The lift")).parentElement).not.toHaveTextContent("Easy");
    hideTags({ hideDifficulty: false, hideCompanies: false });
  });

  it("lists its problems with where to solve each, and opens a released editorial in either language", async () => {
    const { container, api } = show(view(), {
      [`GET ${AFTER}/editorials/A`]: (url) => ({ body: { letter: "A", slug: "lift", title: "The lift", editorial: url.searchParams.get("textLang") === "hi-Latn" ? "Floors gino." : "Count the floors.", textLanguage: url.searchParams.get("textLang") ?? "en", textLanguages: ["en", "hi-Latn"] } }),
    });
    expect(await screen.findByRole("heading", { level: 1, name: "Weekly 13" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open A" })).toHaveAttribute("href", `/practice/${SITE}/problems/lift`);
    expect(screen.getByRole("link", { name: "Solve B" })).toHaveAttribute("href", `/practice/${SITE}/problems/queue`);
    expect(screen.queryByRole("button", { name: /Editorial of B/ })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Editorial of A" }));
    expect(await screen.findByText("Count the floors.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(await screen.findByText("Floors gino.")).toBeInTheDocument();
    expect(api.calls.every((c) => !c.path.includes("board"))).toBe(true);
    expect(await violations(container)).toEqual([]);
  });

  it("draws a released editorial's dry runs and pictures as Learn does, each read from the contest", async () => {
    const pair = visualOf("walk", DRY_RUN_FIXTURES.pair);
    const picture = { key: "lifts", url: "/api/learn-media/s/abc.webp?u=1&e=2&s=3", width: 400, height: 300, small: null, alt: "Three lifts side by side", caption: null };
    const { container, api } = show(view(), {
      [`GET ${AFTER}/editorials/A`]: () => ({ body: { letter: "A", slug: "lift", title: "The lift", editorial: "Count the floors.\n\n[[visual:walk]]\n\n[[img:lifts]]", visuals: [pair], media: [picture], textLanguage: "en", textLanguages: ["en"] } }),
      [`GET ${AFTER}/editorials/A/visuals/walk`]: visualDoc(pair, DRY_RUN_FIXTURES.pair),
    });
    await userEvent.click(await screen.findByRole("button", { name: "Editorial of A" }));
    expect(await screen.findByRole("img", { name: "Three lifts side by side" })).toHaveAttribute("src", picture.url);
    expect(await screen.findByRole("group", { name: /Two pointers on a = / })).toBeInTheDocument();
    expect(container.textContent).not.toContain("[[");
    expect(api.calls.filter((c) => c.path.includes("editorials")).map((c) => c.path)).toEqual([`${AFTER}/editorials/A`, `${AFTER}/editorials/A/visuals/walk`]);
    // The problem's own page may still have it shut: nothing is asked of it.
    expect(api.calls.some((c) => c.path.includes("/problems/"))).toBe(false);
    expect(await violations(container)).toEqual([]);
  });

  it("reads an editorial in the language chosen in Learn", async () => {
    chooseTextLang("hi-Latn");
    show(view(), {
      [`GET ${AFTER}/editorials/A`]: (url) => ({ body: { letter: "A", slug: "lift", title: "The lift", editorial: url.searchParams.get("textLang") === "hi-Latn" ? "Floors gino." : "Count the floors.", textLanguage: url.searchParams.get("textLang") ?? "en", textLanguages: ["en", "hi-Latn"] } }),
    });
    await userEvent.click(await screen.findByRole("button", { name: "Editorial of A" }));
    expect(await screen.findByText("Floors gino.")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Hinglish" })).toBeChecked();
    // The switch stays in its place while the other language comes, and the choice is Learn's from now on.
    await userEvent.click(screen.getByRole("radio", { name: "English" }));
    expect(screen.getByRole("radio", { name: "English" })).toHaveFocus();
    expect(await screen.findByText("Count the floors.")).toBeInTheDocument();
    expect(localStorage.getItem(TEXT_KEY)).toBe("en");
  });

  it("starts a run, keeps its clock in sight, closes the editorials, and ends it only when asked twice", async () => {
    let now = view();
    const { container, api } = show(now, {
      [`GET ${AFTER}`]: () => ({ body: now }),
      [`POST ${AFTER}/runs`]: () => ({ status: 201, body: (now = view({ runs: { closed: null, mine: [run({ solved: 0, startedAt: iso(0), endsAt: iso(60), problems: [{ letter: "A", minute: null, wrong: 0 }, { letter: "B", minute: null, wrong: 0 }] })] } })) }),
      [`POST /practice/${SITE}/contest-runs/r1/finish`]: () => {
        now = view({ runs: { closed: null, mine: [run({ finishedAt: iso(20), place: { rank: 2, of: 181 } })] } });
        return { status: 204 };
      },
    });
    expect(await screen.findByText(/You get 1 h/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Start the clock" }));
    expect(await screen.findByRole("timer", { name: "Time left" })).toHaveTextContent(/59:5\d|1:00:00/);
    expect(screen.queryByRole("button", { name: /Editorial/ })).toBeNull();
    // Beside this page, so the clock stays.
    expect(screen.getByRole("link", { name: /Open A/ })).toHaveAttribute("target", "_blank");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "End early" }));
    expect(api.calls.some((c) => c.path.endsWith("/finish"))).toBe(false);
    await userEvent.click(screen.getByRole("button", { name: "End it" }));
    expect(await screen.findByText("Place 2 of 181")).toBeInTheDocument();
    expect(within(screen.getByRole("heading", { name: "Your runs" }).closest("section")!).getByText(/1 of 2 solved · penalty 26 min/)).toBeInTheDocument();
  });

  it("says when a clock has run out, and that another contest is under way", async () => {
    show(view({ runs: { closed: null, mine: [run({ endsAt: iso(0) })] } }));
    expect(await screen.findByRole("button", { name: "See how it went" })).toBeInTheDocument();
  });

  it("names the run that is under way, with its page, when a second is refused", async () => {
    const other = { id: "r9", kind: "practice", slug: "weekly-12", title: "Weekly 12", startedAt: iso(-10), endsAt: iso(50) };
    const { container } = show(view(), { [`POST ${AFTER}/runs`]: () => ({ status: 409, body: { error: "run_open", message: "…", run: other } }) });
    await userEvent.click(await screen.findByRole("button", { name: "Start the clock" }));
    expect(within(await screen.findByRole("alert")).getByRole("link", { name: "Weekly 12" })).toHaveAttribute("href", `/practice/${SITE}/contest/practice/weekly-12`);
    expect(await violations(container)).toEqual([]);
  });

  it("goes back to the contests by a load outside Learn's shell, whose address the contest app does not have", async () => {
    show(view());
    const all = await within(await screen.findByRole("main")).findByRole("link", { name: "Contests" });
    expect(all).toHaveAttribute("href", `/practice/${SITE}/contests`);
    let taken = false;
    const seen = (e: Event) => {
      taken = e.defaultPrevented;
      e.preventDefault();
    };
    window.addEventListener("click", seen, { once: true });
    await userEvent.click(all);
    expect(taken).toBe(false);
    expect(window.location.pathname).toBe(`/practice/${SITE}/contest/${SLUG}/practice`);
  });

  it("says a learner who registered and never went in did not take it, not that the result failed", async () => {
    at(`contest/${SLUG}/result`);
    fakeApi({ [`GET /practice/${SITE}/proctored-contests/${SLUG}/result`]: () => ({ status: 404, body: { error: "not_entered", message: "…" } }) });
    renderApp();
    expect(await screen.findByText("You did not take this contest")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Scoreboard" })).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/board`);
  });

  it("refuses a second run in words, and says why none can start", async () => {
    const { unmount } = show(view(), { [`POST ${AFTER}/runs`]: () => ({ status: 409, body: { error: "run_open", message: "…" } }) });
    await userEvent.click(await screen.findByRole("button", { name: "Start the clock" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("another contest under way");
    unmount();
    show(view({ released: false, problems: view().problems.map((p) => ({ ...p, slug: null, editorial: false, status: null })), runs: { closed: "problems", mine: [] } }));
    expect(await screen.findByText(/This opens once every problem/)).toBeInTheDocument();
    expect(screen.getByText(/Not in practice yet/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Start the clock" })).toBeNull();
  });

  it("asks a visitor to sign in to start, and brings them back", async () => {
    localStorage.removeItem(SESSION_KEY);
    show(view({ took: false }));
    expect(await screen.findByRole("link", { name: "Sign in to start" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent(`contest/${SLUG}/practice`)}`);
  });

  it.each([
    ["off", 403, "Practising past contests is not open yet"],
    ["not_over", 409, "This contest is not over yet"],
    ["not_found", 404, "No past contest at this address"],
    ["internal", 500, "Could not load the contest"],
  ])("says so when the server answers %s", async (error, status, title) => {
    show(view(), { [`GET ${AFTER}`]: () => ({ status, body: { error, message: "…" } }) });
    expect(await screen.findByText(title)).toBeInTheDocument();
  });

  it("is reached from a published result, with how the rating moved, while its switches are on", async () => {
    at(`contest/${SLUG}/result`);
    fakeApi({
      [`GET /practice/${SITE}/proctored-contests/${SLUG}/result`]: () => ({ body: result({ provisional: false, state: "published", rated: true }) }),
      [`GET /practice/${SITE}/learn-config`]: () => ({ body: { ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, contestVirtual: true, contestRating: true } } }),
      [`GET /practice/${SITE}/contest-rating`]: () => ({ body: { history: [{ kind: "proctored", slug: SLUG, before: 1500, after: 1532 }] } }),
    });
    renderApp();
    expect(await screen.findByRole("link", { name: "Practise this contest" })).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/practice`);
    expect(await screen.findByText("+32")).toBeInTheDocument();
  });
});

describe("the addresses", () => {
  it("has a past contest's practice, of either kind, and draws only what is not proctored in Learn's shell", () => {
    const of = (path: string) => contestRouteOf(SITE, `/practice/${SITE}/${path}`);
    expect(of("contest/weekly-13/practice")).toEqual({ screen: "after", kind: "proctored", slug: "weekly-13" });
    expect(of("contest/practice/weekly-13")).toEqual({ screen: "after", kind: "practice", slug: "weekly-13" });
    const inside = ["contest/x1", "contest/x1/board", "contest/x1/result", "contest/x1/practice", "contest/x1/integrity/Case_1-a"];
    expect(inside.map((p) => inShell(of(p)))).toEqual([true, true, true, true, true]);
    // Learn has each of them, as the contests screen's; and nothing else in three parts.
    expect(inside.map((p) => screenOfRoute(p)?.id)).toEqual(["contests", "contests", "contests", "contests", "contests"]);
    expect([screenOfRoute("help/x1/integrity/c1"), screenOfRoute("contest/x1/other/c1")]).toEqual([undefined, undefined]);
    expect(["contest", "contest/x1/check", "contest/x1/live", "contest/guardian/aaaaaaaaaaaaaaaaaaaaaaaa", "nope"].map((p) => inShell(of(p)))).toEqual([false, false, false, false, false]);
  });
});

describe("a contest's page in Learn's shell", () => {
  const config = (contestShell: boolean) => ({ ...DEFAULT_LEARN_CONFIG, features: { ...DEFAULT_LEARN_CONFIG.features, contestShell } });
  const open = async (path: string, on: boolean) => {
    at(path);
    const api = fakeApi({ [`GET /practice/${SITE}/learn-config`]: () => ({ body: config(on) }), [`GET /practice/${SITE}/proctored-contests/${SLUG}`]: () => ({ body: brief() }) });
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <ContestApp site={SITE} learn />
      </QueryClientProvider>,
    );
    return api;
  };

  it("is Learn's while the switch is on: its side bar, the brief once, no second frame", async () => {
    await open(`contest/${SLUG}`, true);
    expect(await screen.findByRole("heading", { level: 1, name: "Weekly Round 13" }, { timeout: 20_000 })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Learn menu" })).toBeInTheDocument();
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.queryByRole("navigation", { name: "Contest pages" })).toBeNull();
  });

  it("is the contest's own frame while it is off, and always for the check", async () => {
    await open(`contest/${SLUG}`, false);
    expect(await screen.findByRole("navigation", { name: "Contest pages" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 1, name: "Weekly Round 13" })).toBeInTheDocument();
    act(() => at(`contest/${SLUG}/check`));
    await waitFor(() => expect(contestRouteOf(SITE, window.location.pathname)).toMatchObject({ screen: "check" }));
  });
});
