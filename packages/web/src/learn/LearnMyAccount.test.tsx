import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { chosenCodeLang } from "./code-language.ts";
import { applyPreferences, isNewer } from "./device-prefs.ts";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { OVERVIEW, PREFERENCES, SESSIONS_KNOWN } from "./fixtures-account.ts";
import { hideTags } from "./hidden-tags.ts";

/** The account area (TP5, lane E): its pages, what each saves, and its states. */

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const calls = (method: string, path: string) => api.calls.filter((c) => c.method === method && c.path === `/practice/demo${path}`);

async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute("data-hide-companies");
  document.documentElement.removeAttribute("data-hide-difficulty");
});

describe("Overview", () => {
  it("shows the learner and a free plan, with no purchases and nothing to buy at a free launch", async () => {
    at("/account");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Settings" })).toBeInTheDocument();
    const mine = await screen.findByRole("region", { name: "Your account" });
    expect(mine).toHaveTextContent("aarav@example.com");
    expect(mine).toHaveTextContent("Confirmed");
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Purchase history" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Send the link again" })).toBeNull(); // the address is confirmed
    expect(screen.queryByRole("link", { name: "See plans" })).toBeNull();
    const nav = screen.getByRole("navigation", { name: "Account pages" });
    // AI is on in this site's answer (PLUS), so its page is in the menu.
    expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual(["Overview", "Preferences", "Devices", "Privacy and data", "AI credits"]);
    expect(within(nav).getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "page");
    expect(await serious(container)).toEqual([]);
  });

  it("sends the confirmation link again, and says when it could not", async () => {
    at("/account");
    api.routes["GET /practice/demo/account"] = () => ({ body: { ...OVERVIEW, emailVerified: false } });
    api.routes["POST /practice/demo/verify/resend"] = () => ({ status: 429, body: { error: "too_many_attempts", message: "" } });
    renderLearn();
    const send = await screen.findByRole("button", { name: "Send the link again" });
    expect(screen.getByText(/Not confirmed yet/)).toBeInTheDocument();
    await userEvent.click(send);
    expect(await screen.findByRole("alert")).toHaveTextContent("Too many tries. Wait a few minutes, then try again.");
    api.routes["POST /practice/demo/verify/resend"] = () => ({ status: 202, body: { ok: true } });
    await userEvent.click(send);
    expect(await screen.findByText("Sent. Check your inbox and spam.")).toHaveAttribute("role", "status");
    expect(screen.queryByRole("button", { name: "Send the link again" })).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(calls("POST", "/verify/resend")).toHaveLength(2);
  });

  it("lists purchases with their invoices, and leaves AI credits out while AI is soon", async () => {
    at("/account");
    api.routes["GET /practice/demo/plus"] = () => ({ body: { enabled: true, active: true, until: "2027-06-01T00:00:00.000Z", dsaUntil: null, trialDays: 0, freeModules: 1, monthlyCredits: 100, tutor: true, checkout: true, invoices: true, products: [], ai: "soon" } });
    api.routes["GET /practice/demo/orders"] = () => ({
      body: { orders: [{ id: "o1", title: "Plus, 6 months", days: 180, credits: 0, listPaise: 99900, coupon: null, discountPaise: 0, amountPaise: 99900, taxPaise: 0, status: "paid", createdAt: "2026-12-01T00:00:00.000Z", paidAt: "2026-12-01T00:00:00.000Z", refundedAt: null, invoice: "INV-7", creditNote: null }, { id: "o2", title: "Never paid", status: "created", amountPaise: 100, createdAt: "2026-12-01T00:00:00.000Z", paidAt: null, invoice: null }] },
    });
    renderLearn();
    const table = await screen.findByRole("table");
    expect(within(table).getByRole("row", { name: /Plus, 6 months.*₹999.*Paid/ })).toBeInTheDocument();
    expect(within(table).getByRole("link", { name: "View INV-7" })).toHaveAttribute("href", "/practice/demo/invoices/INV-7?learn_v2=0");
    expect(screen.queryByText("Never paid")).toBeNull();
    expect(screen.queryByRole("link", { name: "AI credits" })).toBeNull();
  });

  it("says what deleting it does to Jobs, before it is deleted", async () => {
    at("/account");
    api.routes["GET /practice/demo/me/jobs"] = () => ({ body: { jobs: true, ifDeleted: { en: "Your Jobs account stays.", hi: "आपका Jobs खाता बना रहता है।" } } });
    const { unmount } = renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Delete my account" }));
    expect(await screen.findByText("Your Jobs account stays.")).toBeInTheDocument();
    expect(screen.getByText("आपका Jobs खाता बना रहता है।")).toHaveAttribute("lang", "hi");
    unmount();
    // Where it cannot be asked, what holds for anyone is said.
    api.routes["GET /practice/demo/me/jobs"] = () => ({ status: 500, body: { error: "oops" } });
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Delete my account" }));
    expect(await screen.findByText(/If you also use Jobs with this email/)).toBeInTheDocument();
  });

  it("deletes the account only once its email is typed, then signs out", async () => {
    at("/account");
    api.routes["DELETE /practice/demo/me"] = () => ({ body: { ok: true } });
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Delete my account" }));
    const dialog = screen.getByRole("dialog", { name: "Delete your account for good?" });
    const go = within(dialog).getByRole("button", { name: "Delete my account" });
    expect(go).toBeDisabled();
    await userEvent.type(within(dialog).getByRole("textbox"), "aarav@example.co");
    expect(go).toBeDisabled();
    await userEvent.type(within(dialog).getByRole("textbox"), "m");
    await userEvent.click(go);
    await waitFor(() => expect(localStorage.getItem(SESSION)).toBeNull());
    expect(calls("DELETE", "/me")).toHaveLength(1);
  });
});

describe("Preferences", () => {
  it("saves each change whole, and this device follows it", async () => {
    at("/account/preferences");
    let kept: unknown = PREFERENCES.preferences;
    api.routes["PUT /practice/demo/account/preferences"] = () => {
      kept = api.calls.at(-1)!.body;
      return { body: { preferences: kept, updatedAt: "2026-12-23T06:00:00.000Z" } };
    };
    const { container } = renderLearn();
    await userEvent.click(await screen.findByRole("switch", { name: "Hide company tags" }));
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-hide-companies"));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Code language" }), "java");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Font size" }), "18");
    await userEvent.click(screen.getByRole("radio", { name: "Light" }));
    await waitFor(() => expect(kept).toEqual({ ...PREFERENCES.preferences, theme: "light", codeLang: "java", hideCompanies: true, editor: { ...PREFERENCES.preferences.editor, fontSize: 18 } }));
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-theme", "light"));
    expect(chosenCodeLang()).toBe("java");
    expect(JSON.parse(localStorage.getItem("parikshaa.learn.editor")!)).toEqual({ fontSize: 18 });
    expect(await screen.findByText("Saved")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("a save stands when the next page opens, whatever was in the cache", async () => {
    at("/account/preferences");
    localStorage.setItem("parikshaa.learn.theme", "dark");
    let n = 0;
    let row: unknown = PREFERENCES;
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: row });
    api.routes["PUT /practice/demo/account/preferences"] = () => ({ body: (row = { preferences: api.calls.at(-1)!.body, updatedAt: `2026-12-23T06:00:0${n++}.000Z` }) });
    renderLearn();
    await userEvent.click(await screen.findByRole("radio", { name: "Light" }));
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-theme", "light"));
    await userEvent.click(screen.getByRole("switch", { name: "Hide difficulty tags" }));
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-hide-difficulty"));
    await userEvent.click(screen.getByRole("link", { name: "Devices" }));
    await screen.findByText("Signed in now");
    // The page's own check of the preferences has run by now: the cache has the save, so nothing is undone.
    await new Promise((done) => setTimeout(done, 50));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(document.documentElement).toHaveAttribute("data-hide-difficulty");
    await userEvent.click(screen.getByRole("link", { name: "Preferences" }));
    expect(await screen.findByRole("switch", { name: "Hide difficulty tags" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Light" })).toBeChecked();
  });

  it("offers the editor's font and colours", async () => {
    at("/account/preferences");
    api.routes["PUT /practice/demo/account/preferences"] = () => ({ body: { preferences: api.calls.at(-1)!.body, updatedAt: "2026-12-23T06:00:00.000Z" } });
    renderLearn();
    await userEvent.selectOptions(await screen.findByRole("combobox", { name: "Font" }), "This device's own");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Colours" }), "Always dark");
    await waitFor(() => expect(JSON.parse(localStorage.getItem("parikshaa.learn.editor")!)).toEqual({ fontSize: 14, font: "system", colours: "dark" }));
  });

  it("says when a change did not save, and shows what is kept", async () => {
    at("/account/preferences");
    api.routes["PUT /practice/demo/account/preferences"] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn();
    await userEvent.click(await screen.findByRole("switch", { name: "Hide difficulty tags" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Nothing is lost");
    await waitFor(() => expect(screen.getByRole("switch", { name: "Hide difficulty tags" })).not.toBeChecked());
  });

  it("turns the daily reminder on, with its hour", async () => {
    at("/account/preferences");
    let now = { enabled: false, hour: 19 };
    api.routes["GET /practice/demo/reminders"] = () => ({ body: { ...now, email: true, push: false, devices: 0 } });
    api.routes["PUT /practice/demo/reminders"] = () => {
      now = api.calls.at(-1)!.body as typeof now;
      return { body: now };
    };
    renderLearn();
    await userEvent.click(await screen.findByRole("switch", { name: "Daily reminder" }));
    await userEvent.selectOptions(await screen.findByRole("combobox", { name: "At" }), "7:00 am");
    await waitFor(() => expect(now).toEqual({ enabled: true, hour: 7 }));
  });
});

describe("the account's preferences on another device", () => {
  it("are followed from any page, once, so a later change made here stands", async () => {
    at("/courses");
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { preferences: { ...PREFERENCES.preferences, theme: "light", textLang: "hi-Latn", hideDifficulty: true }, updatedAt: "2026-12-22T06:00:00.000Z" } });
    const { unmount } = renderLearn();
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-theme", "light"));
    expect(localStorage.getItem("parikshaa.learn.text")).toBe("hi-Latn");
    expect(document.documentElement).toHaveAttribute("data-hide-difficulty");
    unmount();
    localStorage.setItem("parikshaa.learn.theme", "dark");
    document.documentElement.removeAttribute("data-hide-difficulty");
    renderLearn();
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-hide-difficulty"));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("are the next learner's own on a shared device, however old, and nothing is hidden once signed out", async () => {
    applyPreferences("demo", "someone-else", { ...PREFERENCES.preferences, hideDifficulty: true }, "2026-12-23T06:00:00.000Z", () => undefined);
    at("/courses");
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { preferences: { ...PREFERENCES.preferences, theme: "light" }, updatedAt: "2026-12-01T06:00:00.000Z" } });
    const { unmount } = renderLearn();
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-theme", "light"));
    expect(document.documentElement).not.toHaveAttribute("data-hide-difficulty");
    unmount();
    hideTags({ hideDifficulty: true, hideCompanies: true });
    localStorage.removeItem(SESSION);
    renderLearn();
    await waitFor(() => expect(document.documentElement).not.toHaveAttribute("data-hide-difficulty"));
  });

  it("only a later save is newer, for the same session", () => {
    applyPreferences("demo", "t", PREFERENCES.preferences, "2026-12-23T06:00:01.000Z", () => undefined);
    expect([isNewer("demo", "t", "2026-12-23T06:00:00.000Z"), isNewer("demo", "t", "2026-12-23T06:00:01.000Z"), isNewer("demo", "t", "2026-12-23T06:00:02.000Z"), isNewer("demo", "u", "2026-12-23T06:00:00.000Z")]).toEqual([false, false, true, true]);
    expect(localStorage.getItem("parikshaa.learn.prefs.demo")).toBe("38 2026-12-23T06:00:01.000Z");
  });
});

describe("hidden tags on the pages themselves", () => {
  it("a problem's page says its level nowhere: not in the bar, and every tag is one the CSS hides", async () => {
    at("/problems/two-sum");
    const open = async () => {
      const view = renderLearn();
      await screen.findByRole("heading", { level: 1, name: /Two sum|Pair/i });
      return view;
    };
    const { container, unmount } = await open();
    const bar = () => document.querySelector(".kit-fbar")!.textContent;
    const told = bar();
    expect(told).toMatch(/Easy|Medium|Hard/);
    const tags = [...container.querySelectorAll("span")].filter((el) => el.children.length === 0 && /^(Easy|Medium|Hard)$/.test(el.textContent ?? ""));
    expect(tags.length).toBeGreaterThan(0);
    // hidden-tags.css: the two names a level's tag has.
    for (const el of tags) expect(el.className).toMatch(/-lvl?-(easy|medium|hard)/);
    // The planner's and the lists' own tags are drawn on other pages; the rule names both.
    const css = readFileSync(resolve(import.meta.dirname, "hidden-tags.css"), "utf8");
    for (const name of [".lc-level", ".lds-level"]) expect(css).toContain(name);
    unmount();
    // Kept from the last visit, before the account answers.
    hideTags({ hideDifficulty: true, hideCompanies: false });
    api.routes["GET /practice/demo/account/preferences"] = () => ({ body: { preferences: { ...PREFERENCES.preferences, hideDifficulty: true }, updatedAt: PREFERENCES.updatedAt } });
    await open();
    expect(bar()).not.toMatch(/Easy|Medium|Hard/);
  });
});

describe("Devices", () => {
  it("ends another session, and says nothing of devices while no history is kept", async () => {
    at("/account/devices");
    api.routes[`DELETE /practice/demo/account/sessions/${"b".repeat(32)}`] = () => ({ body: { ok: true } });
    const { container } = renderLearn();
    const out = await screen.findByRole("button", { name: /^Sign out A signed-in device/ });
    expect(screen.queryByRole("heading", { name: "Sign-in history" })).toBeNull();
    expect(await serious(container)).toEqual([]);
    await userEvent.click(out);
    await waitFor(() => expect(calls("GET", "/account/sessions").length).toBeGreaterThan(1));
    expect(await screen.findByText("Signed out there.")).toBeInTheDocument();
  });

  it("shows the history where the site keeps one: device, method, network and how it ended", async () => {
    at("/account/devices");
    api.routes["GET /practice/demo/account/sessions"] = () => ({ body: SESSIONS_KNOWN });
    const { container } = renderLearn();
    const table = await screen.findByRole("table");
    expect(within(table).getAllByRole("row")).toHaveLength(4);
    expect(within(table).getByRole("row", { name: /Safari on iPhone.*Another one.*Signed out from another device/ })).toBeInTheDocument();
    expect(screen.getByText(/Kept for 90 days/)).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("changes the password, and says which part was wrong", async () => {
    at("/account/devices");
    let answer: { status?: number; body: unknown } = { status: 403, body: { error: "wrong_password" } };
    api.routes["POST /practice/demo/account/password"] = () => answer;
    renderLearn();
    await userEvent.type(await screen.findByLabelText("Current password"), "the old password");
    await userEvent.type(screen.getByLabelText("New password"), "a new long password");
    await userEvent.click(screen.getByRole("button", { name: "Change password" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("not your current password");
    answer = { body: { ended: 1 } };
    await userEvent.click(screen.getByRole("button", { name: "Change password" }));
    expect(await screen.findByText(/Password changed/)).toBeInTheDocument();
    expect(screen.getByLabelText("Current password")).toHaveValue("");
  });

  it("a Google account has no password to change", async () => {
    at("/account/devices");
    api.routes["GET /practice/demo/account"] = () => ({ body: { ...OVERVIEW, hasPassword: false } });
    renderLearn();
    expect(await screen.findByText(/You sign in with Google/)).toBeInTheDocument();
    expect(screen.queryByLabelText("Current password")).toBeNull();
  });
});

describe("Privacy and data", () => {
  it("downloads everything as one file, and says so when asked too often", async () => {
    at("/account/privacy");
    const made: Blob[] = [];
    URL.createObjectURL = vi.fn((b: Blob) => (made.push(b), "blob:x")) as unknown as typeof URL.createObjectURL;
    URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
    let answer: { status?: number; body: unknown } = { body: { account: { name: "Aarav" } } };
    api.routes["GET /practice/demo/account/export"] = () => answer;
    const { container } = renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: "Download my data" }));
    await waitFor(() => expect(click).toHaveBeenCalledTimes(1));
    expect(await made[0]!.text()).toContain("Aarav");
    answer = { status: 429, body: { error: "too_many" } };
    await userEvent.click(screen.getByRole("button", { name: "Download my data" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("a few times");
    expect(await serious(container)).toEqual([]);
    click.mockRestore();
  });
});

describe("its states", () => {
  it("signed out asks to sign in; a failed read can be tried again; an unknown page says so", async () => {
    at("/account/preferences");
    api.routes["GET /practice/demo/account/preferences"] = () => ({ status: 500, body: { error: "internal" } });
    const { unmount } = renderLearn();
    expect(await screen.findByRole("button", { name: /try again/i })).toBeInTheDocument();
    unmount();
    at("/account/nowhere");
    const second = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "There is no such page" })).toBeInTheDocument();
    second.unmount();
    localStorage.removeItem(SESSION);
    at("/account");
    renderLearn();
    expect((await screen.findAllByRole("link", { name: "Sign in" })).at(-1)).toHaveAttribute("href", "/practice/demo/signin?next=account");
    expect(calls("GET", "/account")).toHaveLength(0);
  });
});
