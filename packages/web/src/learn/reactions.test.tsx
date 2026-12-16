import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactionView } from "../practice/client.ts";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { fakeApi, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { pressed, Reactions, RX } from "./reactions.tsx";

/**
 * Like and dislike (reactions.tsx; TP1 L3, #40, reused by L4b): toggles that say whether they are pressed, the like
 * count only through the site's floor, a dislike never counted in view, a press taken back by pressing again, a
 * refusal put back and said, signed out a way to sign in, offline nothing to press.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const ROUTE = "PUT /practice/demo/lessons/binary-search/reaction";
let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
  window.dispatchEvent(new Event("online"));
});

function draw(view: ReactionView | undefined, { signedIn = true } = {}) {
  if (signedIn) localStorage.setItem(SESSION, "pl_good");
  const go = vi.fn();
  const notify = vi.fn();
  const learn: LearnState = {
    site: SITE,
    lang: "en",
    t: (tri) => tri[0],
    theme: "dark",
    setTheme: () => undefined,
    href: (id) => `/practice/${SITE}/${id}`,
    go,
    openSahayak: () => undefined,
    setHere: () => undefined,
    notify,
  };
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  const view_ = render(
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={learn}>
        <LearnDataProvider site={SITE}>
          <Reactions kind="lesson" slug="binary-search" view={view} next="lessons/binary-search?track=dsa" />
        </LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>,
  );
  return { ...view_, go, notify };
}

const group = () => screen.getByRole("group", { name: RX.group[0] });

describe("like and dislike", () => {
  it("moves the count with the learner's own press, and never below nothing", () => {
    expect(pressed({ up: 12, mine: 0 }, 1)).toEqual({ up: 13, mine: 1 });
    expect(pressed({ up: 13, mine: 1 }, 0)).toEqual({ up: 12, mine: 0 });
    expect(pressed({ up: 13, mine: 1 }, -1)).toEqual({ up: 12, mine: -1 });
    expect(pressed({ up: 0, mine: 1 }, 0)).toEqual({ up: 0, mine: 0 });
    // Below the floor there is no count to move.
    expect(pressed({ up: null, mine: 0 }, 1)).toEqual({ up: null, mine: 1 });
  });

  it("likes with the count named, takes it back, and puts the API's answer on show", async () => {
    let value: number | null = null;
    api.routes[ROUTE] = () => {
      value = (api.calls.at(-1)?.body as { value: number }).value;
      return { body: { up: value === 1 ? 13 : 12, mine: value } };
    };
    const { container } = draw({ up: 12, mine: 0 });
    const like = within(group()).getByRole("button", { name: /^Like, 12 likes$/ });
    expect(like).toHaveAttribute("aria-pressed", "false");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(like);
    await waitFor(() => expect(value).toBe(1));
    await waitFor(() => expect(within(group()).getByRole("button", { name: /^Like, 13 likes$/ })).toHaveAttribute("aria-pressed", "true"));
    await userEvent.click(within(group()).getByRole("button", { name: /^Like/ }));
    await waitFor(() => expect(value).toBe(0));
    await waitFor(() => expect(within(group()).getByRole("button", { name: /^Like, 12 likes$/ })).toHaveAttribute("aria-pressed", "false"));
  });

  it("never counts a dislike in view, nor a like below the floor", async () => {
    api.routes[ROUTE] = () => ({ body: { up: null, mine: -1 } });
    draw({ up: null, mine: 0 });
    const dislike = within(group()).getByRole("button", { name: "Dislike" });
    expect(within(group()).getByRole("button", { name: "Like" })).toBeInTheDocument();
    await userEvent.click(dislike);
    await waitFor(() => expect(within(group()).getByRole("button", { name: "Dislike" })).toHaveAttribute("aria-pressed", "true"));
    expect(api.calls.at(-1)).toMatchObject({ method: "PUT", path: "/practice/demo/lessons/binary-search/reaction", body: { value: -1 } });
    expect(group()).not.toHaveTextContent(/\d/);
  });

  it("keeps a keyboard learner's focus on the button while the press is on its way, and takes no second press", async () => {
    let answer: (() => void) | undefined;
    api.routes[ROUTE] = () =>
      new Promise((done) => {
        answer = () => done({ body: { up: 13, mine: 1 } });
      });
    draw({ up: 12, mine: 0 });
    const like = within(group()).getByRole("button", { name: /^Like, 12 likes$/ });
    like.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(like).toHaveAttribute("aria-disabled", "true"));
    expect(like).not.toBeDisabled();
    expect(document.activeElement).toBe(like);
    await userEvent.keyboard("{Enter}");
    expect(api.calls.filter((c) => c.method === "PUT")).toHaveLength(1);
    act(() => answer?.());
    await waitFor(() => expect(like).not.toHaveAttribute("aria-disabled"));
    expect(like).toHaveAttribute("aria-pressed", "true");
    expect(document.activeElement).toBe(like);
  });

  it("puts a refused press back and says so", async () => {
    api.routes[ROUTE] = () => ({ status: 501, body: { error: "not_built" } });
    const { notify } = draw({ up: 50, mine: 0 });
    await userEvent.click(within(group()).getByRole("button", { name: /^Like/ }));
    await waitFor(() => expect(notify).toHaveBeenCalledWith({ tone: "error", text: RX.failed[0] }));
    expect(within(group()).getByRole("button", { name: /^Like, 50 likes$/ })).toHaveAttribute("aria-pressed", "false");
  });

  it("signed out, a press asks to sign in and comes back here", async () => {
    const { go } = draw(undefined, { signedIn: false });
    await userEvent.click(within(group()).getByRole("button", { name: "Like" }));
    expect(go).toHaveBeenCalledWith(`signin?next=${encodeURIComponent("lessons/binary-search?track=dsa")}`);
    expect(api.calls.some((c) => c.method === "PUT")).toBe(false);
  });

  it("offline, nothing to press", () => {
    draw({ up: 3, mine: 1 });
    act(() => {
      window.dispatchEvent(new Event("offline"));
    });
    for (const button of within(group()).getAllByRole("button")) expect(button).toBeDisabled();
  });
});
