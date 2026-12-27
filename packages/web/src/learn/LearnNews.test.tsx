import { act, renderHook, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isPracticeContestPage } from "../practice/contest-path.ts";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { useWhileReading } from "./news.tsx";
import { T } from "./text.ts";
import { DISCUSSION, THREADS } from "./fixtures-social.ts";

/** Replies are told to the learner (migration 0112): the counts beside My reports and My posts, what clears them, and the settings. */

let api: FakeApi;
let small = false;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const calls = (method: string, path: string) => api.calls.filter((c) => c.method === method && c.path === `/practice/demo${path}`);
const news = (reports: number, posts: number, emailVerified = true) => {
  api.routes["GET /practice/demo/me"] = () => ({ body: { id: "l1", name: "Aarav Sharma", email: "aarav@example.com", emailVerified, news: { reports, posts } } });
};
async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  small = false;
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: small && /max-width: (860|1180)px/.test(query), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

describe("the counts", () => {
  it("stand beside My reports and My posts, on the group's name while it is folded, and ask for nothing of their own", async () => {
    news(2, 120);
    at("/help");
    const { container } = renderLearn();
    const side = screen.getByRole("navigation", { name: T.nav[0] });
    // Folded, as it is until the learner opens it.
    await userEvent.click(await within(side).findByRole("button", { name: "More 122 new" }));
    expect(await within(side).findByRole("link", { name: "My reports 2 new" })).toHaveTextContent("2");
    expect(within(side).getByRole("link", { name: "My posts 120 new" })).toHaveTextContent("99+");
    expect(within(side).getByRole("link", { name: "My lists" })).toBeInTheDocument();
    expect(await serious(side)).toEqual([]);
    await userEvent.click(within(side).getByRole("button", { name: "More" }));
    expect(within(side).getByRole("button", { name: "More 122 new" })).toHaveAttribute("aria-expanded", "false");
    expect(calls("GET", "/me")).toHaveLength(1);
    expect(calls("GET", "/reports")).toHaveLength(0);
    // The narrow bar has it small, on the icon.
    await userEvent.click(screen.getByRole("button", { name: T.collapse[0] }));
    await userEvent.click(within(side).getByRole("button", { name: "More 122 new" }));
    expect(within(side).getByRole("link", { name: "My reports 2 new" }).querySelector(".ln-new-corner")).toHaveTextContent("2");
    expect(await serious(container)).toEqual([]);
  });

  it("are on a phone's menu and what opens it, and nowhere when nothing is new or it could not be counted", async () => {
    small = true;
    news(1, 2);
    at("/help");
    const { unmount } = renderLearn();
    const menu = await screen.findByRole("button", { name: `${T.menu[0]} 3 new` });
    expect(screen.getByRole("button", { name: `${T.more[0]} 3 new` })).toBeInTheDocument();
    await userEvent.click(menu);
    const sheet = screen.getByRole("dialog", { name: T.more[0] });
    expect(within(sheet).getByRole("link", { name: "My reports 1 new" })).toBeInTheDocument();
    expect(within(sheet).getByRole("link", { name: "My posts 2 new" })).toBeInTheDocument();
    expect(await serious(sheet)).toEqual([]);
    unmount();
    for (const body of [{ reports: 0, posts: 0 }, null, undefined]) {
      api.routes["GET /practice/demo/me"] = () => ({ body: { id: "l1", name: "Aarav", email: "a@example.com", emailVerified: true, news: body } });
      const view = renderLearn();
      expect(await screen.findByRole("button", { name: T.menu[0] })).toBeInTheDocument();
      expect(view.container.querySelector(".ln-new")).toBeNull();
      view.unmount();
    }
  });

  it("go once a report is read", async () => {
    news(1, 0);
    api.routes["POST /practice/demo/reports/rep-1/seen"] = () => {
      news(0, 0);
      return { body: { ok: true } };
    };
    at("/reports/rep-1");
    renderLearn();
    await waitFor(() => expect(calls("POST", "/reports/rep-1/seen").length).toBeGreaterThan(0));
    await waitFor(() => expect(within(screen.getByRole("navigation", { name: T.nav[0] })).getByRole("link", { name: "My reports" })).toBeInTheDocument());
  });
});

describe("a discussion with new replies", () => {
  it("is marked in My posts, which opens it at the learner's own post", async () => {
    at("/posts");
    api.routes["GET /practice/demo/space/posts"] = () => ({
      body: { intro: "", counts: { experience: 0, solution: 0, comment: 2, story: 0 }, posts: [{ kind: "comment", id: "c-1", title: "Two Sum", text: "Why?", status: "published", at: "2026-12-20T10:00:00Z", problem: "two-sum", lesson: null, anonymous: false, news: true }, { kind: "comment", id: "c-2", title: "Queues", text: "How?", status: "published", at: "2026-12-19T10:00:00Z", problem: null, lesson: "queues", anonymous: false, news: false }] },
    });
    const { container } = renderLearn(undefined, { features: ["discussion"] });
    await screen.findByText("Queues");
    const rows = screen.getAllByRole("listitem").filter((li) => li.querySelector(".lds-post") !== null);
    expect(rows.map((li) => within(li).queryByText("New replies") !== null)).toEqual([true, false]);
    expect(within(rows[0]!).getByRole("link")).toHaveAttribute("href", "/practice/demo/problems/two-sum?tab=discussion&post=c-1");
    expect(within(rows[1]!).getByRole("link")).toHaveAttribute("href", "/practice/demo/lessons/queues?post=c-2");
    expect(await serious(container.querySelector(".pp-page")!)).toEqual([]);
  });

  it("is read once all its replies are on the page, up to the last of them", async () => {
    const thread = THREADS[0]!;
    api.routes["GET /practice/demo/discussion/problem/two-sum"] = () => ({ body: { ...DISCUSSION, threads: [{ ...thread, news: true }] } });
    const all = { ...thread, news: true, moreReplies: 0, replies: [...thread.replies, { ...thread.replies[0]!, id: "r-last", body: "One more." }] };
    api.routes[`GET /practice/demo/discussion-posts/${thread.id}`] = () => ({ body: { kind: "problem", slug: "two-sum", title: "Two Sum", thread: all } });
    api.routes[`POST /practice/demo/discussion-posts/${thread.id}/seen`] = () => ({ body: { ok: true } });
    at("/problems/two-sum?tab=discussion");
    renderLearn(undefined, { features: ["discussion"] });
    const article = (await screen.findAllByRole("article", { name: /^Thread by/ }, { timeout: 10_000 }))[0]!;
    expect(within(article).getByText("New replies")).toBeInTheDocument();
    expect(calls("POST", `/discussion-posts/${thread.id}/seen`)).toHaveLength(0);
    const asked = calls("GET", "/me").length;
    await userEvent.click(within(article).getByRole("button", { name: /^Show \d+ more repl/ }));
    await waitFor(() => expect(calls("POST", `/discussion-posts/${thread.id}/seen`).map((c) => c.body)).toEqual([{ upTo: "r-last" }]));
    // The counts follow.
    await waitFor(() => expect(calls("GET", "/me").length).toBeGreaterThan(asked));
  });

  it("is read again each minute only while somebody is at it", () => {
    vi.useFakeTimers();
    try {
      const again = vi.fn();
      const { rerender, unmount } = renderHook(({ on }) => useWhileReading(on, again), { initialProps: { on: true } });
      act(() => void vi.advanceTimersByTime(60_000));
      expect(again).toHaveBeenCalledTimes(1);
      // Two minutes with no key and no tap: nobody is reading.
      act(() => void vi.advanceTimersByTime(600_000));
      expect(again).toHaveBeenCalledTimes(1);
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "a" }));
      act(() => void vi.advanceTimersByTime(60_000));
      expect(again).toHaveBeenCalledTimes(2);
      rerender({ on: false });
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "a" }));
      act(() => void vi.advanceTimersByTime(120_000));
      expect(again).toHaveBeenCalledTimes(2);
      unmount();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("what a learner is told of", () => {
  const notices = (help: boolean, replies: boolean) => [{ kind: "help", on: help }, { kind: "replies", on: replies }];

  it("is a switch for each kind the site tells of, saved one at a time, and says when no mail can go", async () => {
    news(0, 0, false);
    let now = notices(true, false);
    api.routes["GET /practice/demo/reminders"] = () => ({ body: { enabled: false, hour: 19, email: true, push: false, devices: 0, notices: now } });
    api.routes["PUT /practice/demo/notices"] = () => {
      now = notices(true, true);
      return { body: { notices: now } };
    };
    at("/account/preferences");
    const { container } = renderLearn();
    const replies = await screen.findByRole("switch", { name: "Replies in discussions" });
    expect(screen.getByRole("switch", { name: "Our answers to your reports" })).toBeChecked();
    expect(replies).not.toBeChecked();
    expect(screen.queryByRole("switch", { name: "Contest editorials" })).toBeNull();
    expect(await screen.findByText(/go only to a confirmed email address/)).toBeInTheDocument();
    await userEvent.click(replies);
    await waitFor(() => expect(calls("PUT", "/notices").map((c) => c.body)).toEqual([{ kind: "replies", on: true }]));
    await waitFor(() => expect(screen.getByRole("switch", { name: "Replies in discussions" })).toBeChecked());
    expect(await serious(container)).toEqual([]);
    api.routes["PUT /practice/demo/notices"] = () => ({ status: 500, body: { error: "internal" } });
    await userEvent.click(screen.getByRole("switch", { name: "Our answers to your reports" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("switch", { name: "Our answers to your reports" })).toBeChecked());
  });

  it("takes notifications in this browser, asked for only when turned on, and says when the browser refuses", async () => {
    const sub = { endpoint: "https://fcm.googleapis.com/fcm/send/abc", toJSON: () => ({ endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: "p", auth: "a" } }), unsubscribe: vi.fn(async () => true) };
    let mine: typeof sub | null = null;
    const registration = { pushManager: { getSubscription: async () => mine, subscribe: async () => (mine = sub) } };
    Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { ready: Promise.resolve(registration), getRegistration: async () => registration, addEventListener: () => undefined, removeEventListener: () => undefined } });
    const requestPermission = vi.fn(async () => "denied");
    vi.stubGlobal("PushManager", class {});
    vi.stubGlobal("Notification", { requestPermission });
    api.routes["GET /practice/demo/reminders"] = () => ({ body: { enabled: false, hour: 19, email: false, push: true, devices: mine === null ? 0 : 1, notices: notices(true, false) } });
    api.routes["GET /practice/demo/push/key"] = () => ({ body: { key: "BAbc" } });
    api.routes["POST /practice/demo/push"] = () => ({ status: 201, body: { devices: 1 } });
    api.routes["DELETE /practice/demo/push"] = () => ({ body: { devices: 0 } });
    try {
      at("/account/preferences");
      renderLearn();
      const box = await screen.findByRole("switch", { name: "Notifications in this browser" });
      // No way to send yet: nothing more can be turned on.
      expect(screen.getByRole("switch", { name: "Replies in discussions" })).toBeDisabled();
      expect(requestPermission).not.toHaveBeenCalled();
      await userEvent.click(box);
      expect(await screen.findByRole("alert")).toHaveTextContent("This browser did not allow notifications");
      expect(box).not.toBeChecked();
      requestPermission.mockResolvedValue("granted");
      await userEvent.click(box);
      await waitFor(() => expect(calls("POST", "/push")).toHaveLength(1));
      await waitFor(() => expect(screen.getByRole("switch", { name: "Replies in discussions" })).toBeEnabled());
      await userEvent.click(screen.getByRole("switch", { name: "Notifications in this browser" }));
      await waitFor(() => expect(calls("DELETE", "/push").map((c) => c.body)).toEqual([{ endpoint: sub.endpoint }]));
      expect(sub.unsubscribe).toHaveBeenCalled();
    } finally {
      Reflect.deleteProperty(navigator, "serviceWorker");
    }
  });

  it("ends this browser's notifications when the learner signs out, for whoever uses it next", async () => {
    const sub = { endpoint: "https://fcm.googleapis.com/fcm/send/abc", unsubscribe: vi.fn(async () => true) };
    const registration = { pushManager: { getSubscription: async () => sub } };
    Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { ready: Promise.resolve(registration), getRegistration: async () => registration, addEventListener: () => undefined, removeEventListener: () => undefined } });
    vi.stubGlobal("PushManager", class {});
    vi.stubGlobal("Notification", { requestPermission: async () => "granted" });
    try {
      at("/account/preferences");
      renderLearn();
      await screen.findByRole("heading", { name: "Reminders" });
      expect(sub.unsubscribe).not.toHaveBeenCalled();
      await userEvent.click(screen.getByRole("button", { name: "More options" }));
      await userEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
      await waitFor(() => expect(sub.unsubscribe).toHaveBeenCalledTimes(1));
    } finally {
      Reflect.deleteProperty(navigator, "serviceWorker");
    }
  });

  it("is stopped from a message's link in one click, whichever shell the device shows", () => {
    expect(isPracticeContestPage("demo", "/practice/demo/reminders", "?off=a.help.b")).toBe(true);
    expect(isPracticeContestPage("demo", "/practice/demo/reminders", "")).toBe(false);
    expect(isPracticeContestPage("demo", "/practice/demo/plan", "?off=a")).toBe(false);
  });
});
