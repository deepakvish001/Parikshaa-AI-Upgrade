import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, HOME, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { stepsWanted } from "./first-kept.ts";
import { SPACE_PROFILE } from "./fixtures-space.ts";

/** A learner's first days (feature `firstSteps`): the tour, and what Today says is left to set up. */

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const wait = { timeout: 5000 };
const NEW = { ...HOME, solved: 0, streak: 0, longestStreak: 0, plan: null };
const EMPTY = { ...SPACE_PROFILE, body: { ...SPACE_PROFILE.body, headline: "", education: [], skills: [] } };
const show = () => renderLearn(undefined, { features: ["firstSteps"] });

async function clean(container: Element) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes[0]?.html ?? ""}`)).toEqual([]);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  api.routes["GET /practice/demo/home"] = () => ({ body: NEW });
  api.routes["GET /practice/demo/space/profile"] = () => ({ body: EMPTY });
  at("");
});
afterEach(() => vi.unstubAllGlobals());

describe("the tour", () => {
  it("takes a new learner round once, and ends at making a prep", async () => {
    const { container, unmount } = show();
    const tour = await screen.findByRole("dialog", { name: "A look around" }, wait);
    expect(within(tour).getByRole("heading", { name: "Start each day here" })).toBeInTheDocument();
    expect(within(tour).queryByRole("button", { name: "Back" })).toBeNull();
    await clean(container);
    await userEvent.click(within(tour).getByRole("button", { name: "Next" }));
    expect(within(tour).getByRole("heading", { name: "Get a plan for your date" })).toBeInTheDocument();
    for (;;) {
      const next = within(tour).queryByRole("button", { name: "Next" });
      if (next === null) break;
      await userEvent.click(next);
    }
    await userEvent.click(within(tour).getByRole("button", { name: "Make my prep" }));
    expect(screen.queryByRole("dialog", { name: "A look around" })).toBeNull();
    expect(window.location.pathname).toBe("/practice/demo/plan");
    unmount();
    at("");
    show();
    await screen.findByRole("heading", { level: 2, name: "Finish setting up" }, wait);
    await new Promise((r) => setTimeout(r, 900));
    expect(screen.queryByRole("dialog", { name: "A look around" })).toBeNull();
  });

  it("is over for good when it is skipped, and is not for a learner who has solved something", async () => {
    const first = show();
    await userEvent.click(within(await screen.findByRole("dialog", { name: "A look around" }, wait)).getByRole("button", { name: "Skip" }));
    expect(localStorage.getItem("parikshaa.learn.tour.demo")).toBe("1");
    first.unmount();
    localStorage.removeItem("parikshaa.learn.tour.demo");
    api.routes["GET /practice/demo/home"] = () => ({ body: HOME });
    show();
    await waitFor(() => expect(localStorage.getItem("parikshaa.learn.tour.demo")).toBe("1"), wait);
    expect(screen.queryByRole("dialog", { name: "A look around" })).toBeNull();
  });
});

describe("what is left to set up", () => {
  beforeEach(() => localStorage.setItem("parikshaa.learn.tour.demo", "1"));

  it("lists it with a way to do each, and sends the confirmation mail again", async () => {
    api.routes["GET /practice/demo/me"] = () => ({ body: { id: "l1", name: "Asha", email: "asha@example.com", emailVerified: false } });
    api.routes["POST /practice/demo/verify/resend"] = () => ({ status: 202, body: { ok: true } });
    const { container } = show();
    const card = (await screen.findByRole("heading", { level: 2, name: "Finish setting up" }, wait)).closest("section")!;
    expect(card).toHaveTextContent("0 of 5 done");
    expect(within(card).getByRole("link", { name: "Make it: Make your prep" })).toHaveAttribute("href", "/practice/demo/plan");
    await clean(container);
    await userEvent.click(within(card).getByRole("button", { name: "Send it again" }));
    expect(await within(card).findByText(/^Sent\./)).toBeInTheDocument();
    await userEvent.click(within(card).getByRole("link", { name: "Write it: Say who you are" }));
    expect(await screen.findByRole("dialog", { name: "Edit profile" }, wait)).toBeInTheDocument();
  });

  it("goes for some days on Not now, and for good once all is done", async () => {
    const first = show();
    await userEvent.click(await screen.findByRole("button", { name: "Not now" }, wait));
    expect(screen.queryByRole("heading", { name: "Finish setting up" })).toBeNull();
    expect(stepsWanted("demo")).toBe(false);
    expect(stepsWanted("demo", Date.now() + 4 * 86_400_000)).toBe(true);
    first.unmount();
    localStorage.removeItem("parikshaa.learn.first-steps.demo");
    api.routes["GET /practice/demo/home"] = () => ({ body: HOME });
    api.routes["GET /practice/demo/space/profile"] = () => ({ body: { ...EMPTY, body: { ...EMPTY.body, headline: "Third year, CSE", skills: ["C++"], education: [{ place: "MMMUT", course: "B.Tech", from: "2024-08", to: null }] } } });
    show();
    await waitFor(() => expect(localStorage.getItem("parikshaa.learn.first-steps.demo")).toBe("done"), wait);
    expect(screen.queryByRole("heading", { name: "Finish setting up" })).toBeNull();
  });

  it("is not there while the feature is off", async () => {
    renderLearn();
    await screen.findByRole("heading", { level: 1 }, wait);
    await new Promise((r) => setTimeout(r, 300));
    expect(screen.queryByRole("heading", { name: "Finish setting up" })).toBeNull();
    expect(api.calls.some((c) => c.path.endsWith("/space/profile"))).toBe(false);
  });
});
