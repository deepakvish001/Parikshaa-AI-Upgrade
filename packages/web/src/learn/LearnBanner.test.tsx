import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LiveAnnouncement } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { closedKey } from "./LearnBanner.tsx";
import { TEXT_KEY } from "./text-lang.ts";

/**
 * Learn's announcement (migration 0098): the quiet line above the page. Its five states (nothing while it loads, none,
 * a failed read; the last one offline; the line), its language, its link, closing it signed in and out, and the phone.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const NOTE: LiveAnnouncement = {
  id: "an-1",
  text: { en: "Weekly contest on Sunday at 8 pm.", hg: "", hi: "" },
  link: { href: `/practice/${SITE}/contests`, label: { en: "See contests", hg: "", hi: "" } },
  dismissible: true,
  endsAt: null,
};

let api: FakeApi;
const say = (announcement: LiveAnnouncement | null, status = 200) => {
  api.routes["GET /practice/demo/announcement"] = () => (status === 200 ? { body: { announcement } } : { status, body: { error: "boom" } });
};
const banner = () => screen.findByRole("complementary", { name: "Announcement" });
const phone = (on: boolean) => {
  window.matchMedia = vi.fn((query: string) => ({ matches: on && query.includes("max-width: 860px"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
};

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}/courses`);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  phone(false);
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Learn's announcement", () => {
  it("shows nothing when there is none, and nothing when the read fails: the page goes on", async () => {
    renderLearn(SITE, { launch: true });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/announcement")).toBe(true));
    await act(async () => undefined);
    expect(screen.queryByRole("complementary", { name: "Announcement" })).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("stays quiet on a failed read", async () => {
    api = fakeApi();
    say(null, 500);
    renderLearn(SITE, { launch: true });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/announcement")).toBe(true));
    await act(async () => undefined);
    expect(screen.queryByRole("complementary", { name: "Announcement" })).toBeNull();
  });

  it("shows the line with its link, which opens inside Learn; signed out, closing keeps it closed on this device", async () => {
    say(NOTE);
    const { container, unmount } = renderLearn(SITE, { launch: true });
    const line = await banner();
    expect(line).toHaveTextContent("Weekly contest on Sunday at 8 pm. See contests");
    expect(within(line).getByText("Weekly contest on Sunday at 8 pm.", { exact: false })).toHaveAttribute("lang", "en");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(line).getByRole("link", { name: "See contests" }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/contests`);

    await userEvent.click(within(await banner()).getByRole("button", { name: "Close this announcement" }));
    expect(screen.queryByRole("complementary", { name: "Announcement" })).toBeNull();
    expect(JSON.parse(localStorage.getItem(closedKey(SITE))!)).toEqual(["an-1"]);
    expect(api.calls.some((c) => c.method === "POST")).toBe(false);
    unmount();
    renderLearn(SITE, { launch: true });
    await waitFor(() => expect(api.calls.filter((c) => c.path === "/practice/demo/announcement")).toHaveLength(2));
    await act(async () => undefined);
    expect(screen.queryByRole("complementary", { name: "Announcement" })).toBeNull();
  });

  it("signed in, closing it tells the server too, so their other devices hide it", async () => {
    localStorage.setItem(SESSION, "pl_good");
    say(NOTE);
    api.routes["POST /practice/demo/announcements/an-1/dismiss"] = () => ({ status: 204, body: null });
    renderLearn(SITE, { launch: true });
    await userEvent.click(within(await banner()).getByRole("button", { name: "Close this announcement" }));
    await waitFor(() => expect(api.calls).toContainEqual({ method: "POST", path: "/practice/demo/announcements/an-1/dismiss", auth: "Bearer pl_good" }));
    expect(api.calls.find((c) => c.path === "/practice/demo/announcement")?.auth).toBe("Bearer pl_good");
  });

  it("is in English even for a learner who reads Hinglish (owner, 16 Dec 2026); a link out opens apart", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    // An older API could still send the words of one saved before the rule in Hinglish: they are not shown.
    say({ ...NOTE, text: { ...NOTE.text, hg: "Sunday raat 8 baje weekly contest." }, link: { href: "https://example.com/rules", label: { en: "Rules", hg: "Niyam", hi: "" } } });
    renderLearn(SITE, { launch: true });
    const line = await banner();
    expect(line).toHaveTextContent("Weekly contest on Sunday at 8 pm.");
    expect(line).not.toHaveTextContent(/Sunday raat|Niyam/);
    expect(within(line).getByText("Weekly contest on Sunday at 8 pm.", { exact: false })).toHaveAttribute("lang", "en");
    const out = within(line).getByRole("link", { name: "Rules" });
    expect(out).toHaveAttribute("target", "_blank");
    expect(out).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("keeps any address on this site in this tab: Learn's home without a trailing slash goes inside Learn", async () => {
    say({ ...NOTE, link: { href: `/practice/${SITE}`, label: { en: "Home", hg: "", hi: "" } } });
    const { unmount } = renderLearn(SITE, { launch: true });
    const home = within(await banner()).getByRole("link", { name: "Home" });
    expect(home).not.toHaveAttribute("target");
    await userEvent.click(home);
    expect(window.location.pathname).toBe(`/practice/${SITE}/`);
    unmount();
    api = fakeApi();
    say({ ...NOTE, link: { href: "/help/contest-rules", label: { en: "Rules", hg: "", hi: "" } } });
    renderLearn(SITE, { launch: true });
    expect(within(await banner()).getByRole("link", { name: "Rules" })).not.toHaveAttribute("target");
  });

  it("has no close button when staff keep it open, and goes once its end has passed", async () => {
    say({ ...NOTE, link: null, dismissible: false });
    const { unmount } = renderLearn(SITE, { launch: true });
    expect(within(await banner()).queryByRole("button")).toBeNull();
    unmount();
    api = fakeApi();
    say({ ...NOTE, endsAt: new Date(Date.now() - 1000).toISOString() });
    renderLearn(SITE, { launch: true });
    await waitFor(() => expect(api.calls.some((c) => c.path === "/practice/demo/announcement")).toBe(true));
    await act(async () => undefined);
    expect(screen.queryByRole("complementary", { name: "Announcement" })).toBeNull();
  });

  it("sits above the page on a phone too, with its close button", async () => {
    phone(true);
    say(NOTE);
    const { container } = renderLearn(SITE, { launch: true });
    const line = await banner();
    expect(container.querySelector(".ln-app")).toHaveClass("ln-is-phone");
    expect(line.closest(".ln-page")).not.toBeNull();
    expect(within(line).getByRole("button", { name: "Close this announcement" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
});
