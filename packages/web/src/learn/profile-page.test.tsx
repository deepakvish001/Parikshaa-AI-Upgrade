import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { SPACE_OPEN, SPACE_PROFILE } from "./fixtures-space.ts";

/** A profile's own page, `/u/<username>`, as Learn leads to it, opens it and shares it (docs/learn/PROOF-BUILD.md P1). */

let api: FakeApi;
const S = "/practice/demo/space";
const wait = { timeout: 5000 };
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const sent = (method: string, path: string) => api.calls.filter((c) => c.method === method && c.path === path).map((c) => c.body);
const SECTIONS = ["contests", ...SPACE_PROFILE.sections];
const mine = (open: object) => {
  api.routes[`GET ${S}/profile`] = () => ({ body: { ...SPACE_PROFILE, sections: SECTIONS, open: { ...SPACE_PROFILE.open, allowed: true, page: null, changesFrom: null, was: null, ...open } } });
};
const show = async () => {
  at("/profile");
  renderLearn(undefined, { features: ["publicProfile", "profilePage"] });
  await screen.findByRole("heading", { level: 1, name: "Aarav Sharma" }, wait);
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});

describe("another learner's profile", () => {
  it("leads to its own page where it has one, and only to a page of ours", async () => {
    api.routes[`GET ${S}/profile-page/aarav`] = () => ({ body: { to: "/u/aarav-s" } });
    api.routes[`GET ${S}/profiles/aarav`] = () => ({ body: SPACE_OPEN });
    at("/profile/aarav");
    const { unmount } = renderLearn(undefined, { features: ["publicProfile", "profilePage"] });
    expect(await screen.findByRole("link", { name: /\/u\/aarav-s$/ }, wait)).toHaveAttribute("href", "/u/aarav-s");
    expect(sent("GET", `${S}/profiles/aarav`)).toEqual([]);
    unmount();
    api.routes[`GET ${S}/profile-page/aarav`] = () => ({ body: { to: "//elsewhere.test/u/aarav" } });
    renderLearn(undefined, { features: ["publicProfile", "profilePage"] });
    expect(await screen.findByRole("heading", { level: 1, name: SPACE_OPEN.name }, wait)).toBeInTheDocument();
  });

  it("opens in Learn as before with the switch off, without asking", async () => {
    api.routes[`GET ${S}/profiles/aarav`] = () => ({ body: SPACE_OPEN });
    at("/profile/aarav");
    renderLearn(undefined, { features: ["publicProfile"] });
    expect(await screen.findByRole("heading", { level: 1, name: SPACE_OPEN.name }, wait)).toBeInTheDocument();
    expect(sent("GET", `${S}/profile-page/aarav`)).toEqual([]);
  });
});

describe("one's own", () => {
  it("opens with the words that name what only that page shows, and asks apart about search engines", async () => {
    mine({});
    api.routes[`PUT ${S}/profile`] = () => ({ body: SPACE_PROFILE.body });
    api.routes[`PUT ${S}/profile/open`] = () => ({ body: { ...SPACE_PROFILE.open, on: true, username: "aarav", page: "/u/aarav" } });
    await show();
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    const dialog = await screen.findByRole("dialog", { name: "Share your profile" });
    expect(dialog).toHaveTextContent("Never your email, phone or college ID");
    const listed = within(dialog).getByRole("checkbox", { name: "Let search engines list my page" });
    expect(listed).not.toBeChecked();
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Contests and rating" }));
    await userEvent.type(within(dialog).getByRole("textbox"), "aarav");
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "I am 18 or older" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Open to others" }));
    // 2 is core's PROFILE_NOTICE_VERSION, the words of this dialog.
    await waitFor(() => expect(sent("PUT", `${S}/profile/open`)).toEqual([{ on: true, username: "aarav", adult: true, notice: 2 }]));
    expect(sent("PUT", `${S}/profile`)[0]).toMatchObject({ keptBack: ["contests"], listed: false });
  });

  it("is shared with its address, two places to post it, and its card", async () => {
    mine({ on: true, username: "aarav", page: "/u/aarav" });
    await show();
    await userEvent.click(screen.getByRole("button", { name: "Share card" }));
    const dialog = await screen.findByRole("dialog", { name: "Share your profile" });
    const url = `${window.location.origin}/u/aarav`;
    expect(within(dialog).getByRole("textbox", { name: "Your page" })).toHaveValue(url);
    expect(within(dialog).getByRole("link", { name: /^LinkedIn/ })).toHaveAttribute("href", `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
    expect(within(dialog).getByRole("link", { name: /^WhatsApp/ }).getAttribute("href")).toContain(encodeURIComponent(url));
    expect(within(dialog).getByRole("link", { name: "Download for a story" })).toHaveAttribute("href", "/u/aarav/story.png");
    const result = await axe.run(dialog, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
    expect(result.violations.map((v) => v.id)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("button", { name: "Who sees what" }));
    expect(await screen.findByRole("button", { name: "Close to others" })).toBeInTheDocument();
  });

  it("says when a changed username may change again, and what became of one another person had too", async () => {
    mine({ on: true, username: "aarav-2", page: "/u/aarav-2", was: "aarav", changesFrom: "2027-01-20T06:00:00Z", noticeOld: true });
    await show();
    expect(screen.getByText(/Your username is now aarav-2\. aarav was in use on another site too/)).toBeVisible();
    expect(screen.getByText(/Others see the new parts only once you open Sharing and save/)).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Sharing" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("textbox")).toHaveAttribute("readonly");
    expect(dialog).toHaveTextContent("It can change again on 20 January.");
  });
});
