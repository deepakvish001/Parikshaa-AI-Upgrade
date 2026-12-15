import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContestList } from "./ContestList.tsx";
import { at, CARD, fakeApi, renderApp, SESSION_KEY, setWidth, SITE, SLUG, violations, wrap } from "./testing.tsx";

/**
 * L1, the list (CONTEST.md §3.1): upcoming, live and past contests as cards with the time in IST, the length and
 * problems, how many registered, the proctoring level and the way in; its loading, failed, empty and offline states;
 * inside Learn's shell (`embedded`) without the contest app's frame; axe finding nothing at 1440, 390 and 320 px, in
 * both themes.
 */

const LIST = `GET /practice/${SITE}/proctored-contests`;

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  setWidth(1440);
  at("contest");
});
afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute("data-theme");
});

describe("the list of contests", () => {
  it("shows each upcoming contest's card: when in IST, how long, how many, the level, and the way in", async () => {
    fakeApi({ [LIST]: () => ({ body: { contests: [CARD, { ...CARD, slug: "past-1", title: "Weekly Round 12", state: "published", mine: { state: "registered" } }] } }) });
    renderApp();
    const card = (await screen.findByRole("heading", { name: "Weekly Round 13" })).closest("article")!;
    expect(within(card).getByText(/Sun, 13 Dec · 8:00 pm – 9:30 pm IST/)).toBeInTheDocument();
    expect(within(card).getByText("90 min · 4 problems")).toBeInTheDocument();
    expect(within(card).getByText("4,210 registered")).toBeInTheDocument();
    expect(within(card).getByText("Strict: camera + screen")).toBeInTheDocument();
    expect(within(card).getByText("Rated")).toBeInTheDocument();
    expect(within(card).getByRole("link", { name: "Register" })).toHaveAttribute("href", "/practice/demo/contest/weekly-13");
    // Past contests wait in their own tab.
    expect(screen.queryByText("Weekly Round 12")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "Past" }));
    expect(await screen.findByRole("link", { name: "Result" })).toHaveAttribute("href", "/practice/demo/contest/past-1/result");
  });

  it("opens on the live tab while one is live, with Enter for a registered learner", async () => {
    localStorage.setItem(SESSION_KEY, "pl_good");
    const api = fakeApi({ [LIST]: () => ({ body: { contests: [{ ...CARD, state: "live", mine: { state: "registered" } }] } }) });
    renderApp();
    const enter = await screen.findByRole("link", { name: "Enter" });
    expect(enter).toHaveAttribute("href", "/practice/demo/contest/weekly-13/live");
    expect(screen.getByRole("radio", { name: "Live, 1" })).toHaveAttribute("aria-checked", "true");
    expect(api.calls.find((c) => c.path.endsWith("/proctored-contests"))?.auth).toBe("Bearer pl_good");
    // A plain click moves without a reload.
    await userEvent.click(enter);
    expect(window.location.pathname).toBe("/practice/demo/contest/weekly-13/live");
  });

  it("says when there are none, with the one next step", async () => {
    fakeApi({ [LIST]: () => ({ body: { contests: [] } }) });
    renderApp();
    expect(await screen.findByRole("heading", { name: "No contest is coming up yet" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Practise meanwhile" })).toHaveAttribute("href", "/practice/demo/");
  });

  it("shows loading in words, then a failure with a way to try again and a reference", async () => {
    let fail = true;
    fakeApi({ [LIST]: () => (fail ? { status: 500, body: { error: "internal" } } : { body: { contests: [CARD] } }) });
    renderApp();
    expect(screen.getByRole("status")).toHaveTextContent(/Loading contests/);
    expect(await screen.findByRole("alert")).toHaveTextContent(/Could not load the contests/);
    expect(screen.getByText(/Reference internal/)).toBeInTheDocument();
    fail = false;
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { name: "Weekly Round 13" })).toBeInTheDocument();
  });

  it("says so when offline", async () => {
    fakeApi({ [LIST]: () => ({ body: { contests: [CARD] } }) });
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    renderApp();
    expect(await screen.findByText("You are offline.")).toBeInTheDocument();
    vi.restoreAllMocks();
  });

  it("draws inside Learn's shell without the contest app's frame", async () => {
    fakeApi({ [LIST]: () => ({ body: { contests: [CARD] } }) });
    render(wrap(<ContestList site={SITE} embedded />));
    expect(await screen.findByRole("heading", { name: "Weekly Round 13" })).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Contest pages" })).not.toBeInTheDocument();
    // Learn's shell keeps its own theme.
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
    // A card's link is a load of the contest's address, not a move inside Learn: only a load brings the contest app.
    const link = screen.getByRole("link", { name: "Weekly Round 13" });
    expect(link).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}`);
    const click = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    link.addEventListener("click", (e) => e.preventDefault(), { once: true });
    const before = window.location.pathname;
    link.dispatchEvent(click);
    expect(window.location.pathname).toBe(before);
  });

  it.each([1440, 390, 320])("has nothing axe finds serious at %i px, in both themes", async (width) => {
    setWidth(width);
    fakeApi({ [LIST]: () => ({ body: { contests: [CARD, { ...CARD, slug: "live-1", state: "live" }] } }) });
    const { container } = renderApp();
    await screen.findAllByRole("heading", { name: "Weekly Round 13" });
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Use the light theme" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    await waitFor(async () => expect(await violations(container)).toEqual([]));
  });
});
