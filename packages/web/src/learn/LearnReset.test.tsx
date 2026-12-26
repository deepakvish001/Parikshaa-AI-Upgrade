import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { W } from "./LearnAccount.tsx";
import { PW } from "./password-field.tsx";
import { R } from "./LearnReset.tsx";
import { dropResetToken, isRecoverPath, resetOffer, resetToken } from "./reset-link.ts";

/**
 * A forgotten password (LearnReset.tsx): when signing in offers it, asking for the link, and setting the password with
 * the mailed link, whose token leaves the address before anything is drawn. On the real API: e2e learn-reset.spec.ts.
 */

const en = (tri: readonly [string]) => tri[0];
const TOKEN = "f".repeat(64);
let api: FakeApi;

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const bodies = (path: string) =>
  vi.mocked(fetch).mock.calls.filter(([url, init]) => String(url).endsWith(path) && init?.method === "POST").map(([, init]) => JSON.parse(String(init?.body)) as unknown);
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const options = (more: object) => (api.routes["GET /practice/demo/sign-in-options"] = () => ({ body: { google: false, requireVerified: false, ...more } }));
const session = { token: "pl_new", expiresAt: "2026-11-27T00:00:00Z", learner: { id: "l1", name: "Asha", email: "asha@example.com", emailVerified: true } };

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  dropResetToken();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  options({ passwordReset: true, helpEmail: null });
});
afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute("data-theme");
});

describe("on the sign-in page", () => {
  it("is offered while the server sends mail, in launch mode too, and never on signing up", async () => {
    at("/signin");
    const first = renderLearn(SITE, { launch: true });
    await userEvent.click(await screen.findByRole("link", { name: en(W.forgot) }));
    expect(await screen.findByRole("heading", { level: 1, name: en(R.askTitle) })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/forgot-password`);
    expect(document.title).toContain("Forgot password");
    first.unmount();
    at("/signup");
    renderLearn();
    await screen.findByRole("button", { name: en(W.signUp) });
    expect(screen.queryByRole("link", { name: en(W.forgot) })).not.toBeInTheDocument();
  });

  it("without mail points to the help address, and says nothing where there is none", async () => {
    options({ passwordReset: false, helpEmail: "help@nit.test" });
    at("/signin");
    const first = renderLearn();
    expect(await screen.findByRole("link", { name: "help@nit.test" })).toHaveAttribute("href", "mailto:help@nit.test");
    expect(screen.queryByRole("link", { name: en(W.forgot) })).not.toBeInTheDocument();
    expect(await violations(first.container)).toEqual([]);
    expect(resetOffer({ passwordReset: false, helpEmail: null })).toBeNull();
    // A server from before this, or an answer that has not come.
    expect(resetOffer({})).toBeNull();
    expect(resetOffer(undefined)).toBeNull();
  });
});

describe("asking for a link", () => {
  it("sends the address, and says only that a link is on its way if there is an account", async () => {
    api.routes["POST /practice/demo/password-reset"] = () => ({ status: 202, body: { ok: true } });
    at("/forgot-password");
    const { container } = renderLearn();
    await userEvent.type(await screen.findByLabelText(en(W.email)), "  asha@example.com ");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: en(R.ask) }));
    const heading = await screen.findByRole("heading", { level: 1, name: en(R.sentTitle) });
    expect(heading).toHaveFocus();
    expect(screen.getByText(/^If an account here uses asha@example\.com/)).toBeInTheDocument();
    expect(bodies("/password-reset")).toEqual([{ email: "asha@example.com" }]);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: en(R.other) }));
    expect(screen.getByLabelText(en(W.email))).toBeInTheDocument();
  });

  it("says why it was refused, and never that a link was sent", async () => {
    at("/forgot-password");
    renderLearn();
    await userEvent.type(await screen.findByLabelText(en(W.email)), "asha@example.com");
    for (const [status, body, words] of [
      [429, { error: "too_many_attempts" }, R.askMany],
      [503, { error: "mail_off" }, R.off],
      [422, { error: "invalid" }, R.badEmail],
      [500, { error: "internal" }, W.failed],
      [404, { error: "not_found" }, W.siteMissing],
    ] as const) {
      api.routes["POST /practice/demo/password-reset"] = () => ({ status, body });
      await userEvent.click(screen.getByRole("button", { name: en(R.ask) }));
      await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(en(words)));
      expect(screen.queryByText(en(R.sentTitle))).not.toBeInTheDocument();
    }
  });

  it("opened while there is no mail, says so with whom to ask", async () => {
    options({ passwordReset: false, helpEmail: "help@nit.test" });
    at("/forgot-password");
    const { container, unmount } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(R.offTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "help@nit.test" })).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    unmount();
    options({ passwordReset: false, helpEmail: null });
    renderLearn();
    expect(await screen.findByText(new RegExp(en(R.offAsk)))).toBeInTheDocument();
  });

  it("says when the site is closed", async () => {
    api.routes["GET /practice/demo/sign-in-options"] = () => ({ status: 404, body: { error: "not_found" } });
    at("/forgot-password");
    renderLearn();
    expect(await screen.findByRole("alert")).toHaveTextContent(en(W.siteMissing));
  });
});

describe("the link from the mail", () => {
  it("takes the token out of the address at once, sets the password and signs in", async () => {
    api.routes["POST /practice/demo/password-reset/confirm"] = () => ({ body: session });
    at(`/reset-password#token=${TOKEN}`);
    const { container } = renderLearn();
    expect(window.location.href).not.toContain(TOKEN);
    expect(window.location.hash).toBe("");
    const box = await screen.findByLabelText(en(R.password));
    expect(box).toHaveAttribute("type", "password");
    await userEvent.click(screen.getByRole("button", { name: en(PW.peek) }));
    expect(box).toHaveAttribute("type", "text");
    expect(await violations(container)).toEqual([]);
    await userEvent.type(box, "a brand new password");
    await userEvent.click(screen.getByRole("button", { name: en(R.save) }));
    expect(await screen.findByRole("heading", { level: 1, name: en(R.doneTitle) })).toHaveFocus();
    expect(bodies("/password-reset/confirm")).toEqual([{ token: TOKEN, password: "a brand new password" }]);
    expect(localStorage.getItem(SESSION)).toBe("pl_new");
    expect(resetToken()).toBeNull();
    // The token went in that one body and nowhere else: no address asked for, nothing kept.
    expect(vi.mocked(fetch).mock.calls.map(([url]) => String(url)).join(" ")).not.toContain(TOKEN);
    expect(JSON.stringify({ ...localStorage, ...sessionStorage })).not.toContain(TOKEN);
    expect(await violations(container)).toEqual([]);
    expect(screen.getByRole("link", { name: en(R.go) })).toHaveAttribute("href", `/practice/${SITE}/aaj`);
  });

  it("a dead link says so and offers a new one; a weak password keeps the link", async () => {
    api.routes["POST /practice/demo/password-reset/confirm"] = () => ({ status: 422, body: { error: "weak_password" } });
    at(`/reset-password#token=${TOKEN}`);
    renderLearn();
    await userEvent.type(await screen.findByLabelText(en(R.password)), "a brand new password");
    await userEvent.click(screen.getByRole("button", { name: en(R.save) }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(R.weak));
    api.routes["POST /practice/demo/password-reset/confirm"] = () => ({ status: 410, body: { error: "dead_link" } });
    await userEvent.click(screen.getByRole("button", { name: en(R.save) }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(en(R.dead)));
    // The form is gone, and the focus with it unless it is moved.
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
    expect(resetToken()).toBeNull();
    expect(localStorage.getItem(SESSION)).toBeNull();
    // A newer link opened in this tab changes only the fragment.
    act(() => {
      window.history.replaceState(null, "", `#token=${"e".repeat(64)}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(await screen.findByLabelText(en(R.password))).toHaveValue("");
    expect(window.location.hash).toBe("");
    expect(resetToken()).toBe("e".repeat(64));
  });

  it("a link cut short by the mail program is a dead one, not a fault to try again", async () => {
    api.routes["POST /practice/demo/password-reset/confirm"] = () => ({ status: 400, body: { error: "invalid_request" } });
    at("/reset-password#token=ab12");
    renderLearn();
    await userEvent.type(await screen.findByLabelText(en(R.password)), "a brand new password");
    await userEvent.click(screen.getByRole("button", { name: en(R.save) }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(R.dead));
    expect(screen.getByRole("link", { name: en(R.again) })).toBeInTheDocument();
  });

  it("opened without a link, says to open it from the mail", async () => {
    at("/reset-password");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(R.noLinkTitle) })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("link", { name: en(R.again) }));
    expect(await screen.findByRole("heading", { level: 1, name: en(R.askTitle) })).toBeInTheDocument();
  });

  it("knows its two pages, and no other", () => {
    expect(["/practice/demo/forgot-password", "/practice/demo/reset-password/"].map((p) => isRecoverPath("demo", p))).toEqual([true, true]);
    expect(["/practice/other/reset-password", "/practice/demo/reset-password/x", "/practice/demo"].map((p) => isRecoverPath("demo", p))).toEqual([false, false, false]);
  });
});
