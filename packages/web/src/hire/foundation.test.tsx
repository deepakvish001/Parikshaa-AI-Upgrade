import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HireClient, HireError } from "./client.ts";
import { cameFrom, hireRouteOf } from "./routes.ts";
import { readSession, saveSession } from "./session.ts";
import { APP_ID, application, fakeApi, fresh, refused, renderHire, session, signInHere, stepsAt, stopClock, NOW, TOKEN, violations } from "./testing.tsx";
import { ago, day, experience, lower, moment, mustBe, pay, standingOf } from "./words.ts";

/** What every page of Hire's stands on: addresses, the client, the session, the words, the frame and signing in. */

beforeEach(fresh);
afterEach(fresh);

describe("addresses", () => {
  it("knows its own pages, and nothing else", () => {
    expect(hireRouteOf("/jobs/PKC-7K2M9Q.be7k2m")).toEqual({ page: "job", company: "PKC-7K2M9Q", code: "BE7K2M" });
    expect(hireRouteOf("/jobs/PKC-7K2M9Q.BE7K2M/apply/")).toEqual({ page: "apply", company: "PKC-7K2M9Q", code: "BE7K2M" });
    expect(hireRouteOf("/jobs/")).toEqual({ page: "find" });
    expect(hireRouteOf("/careers/PKC-7K2M9Q")).toEqual({ page: "careers", company: "PKC-7K2M9Q" });
    expect(hireRouteOf("/my/")).toEqual({ page: "applications" });
    expect(hireRouteOf("/my/profile")).toEqual({ page: "profile" });
    expect(hireRouteOf("/my/check")).toEqual({ page: "check" });
    expect(hireRouteOf(`/my/${APP_ID}`)).toEqual({ page: "application", applicationId: APP_ID });
    expect(hireRouteOf(`/my/${APP_ID}/ai-interview`)).toEqual({ page: "room", applicationId: APP_ID, room: "ai-interview", rest: "" });
    expect(hireRouteOf(`/my/${APP_ID}/test/check/2`)).toMatchObject({ room: "test", rest: "check/2" });
    for (const lost of ["/jobs/PKC-7K2M9Q", "/jobs/a.b", "/careers", `/my/${APP_ID}/elsewhere`, "/my/x"]) expect(hireRouteOf(lost)).toEqual({ page: "lost" });
  });

  it("reads where someone came from, and drops a tag the server would refuse", () => {
    expect(cameFrom("?src=linkedin")).toEqual({ source: "link", sourceTag: "linkedin", referrer: null });
    expect(cameFrom("?from=careers")).toEqual({ source: "careers", sourceTag: null, referrer: null });
    expect(cameFrom("?ref=Asha%20Rao&src=whatsapp")).toEqual({ source: "referral", sourceTag: "whatsapp", referrer: "Asha Rao" });
    expect(cameFrom("?src=%3Cscript%3E").sourceTag).toBeNull();
  });
});

describe("the client", () => {
  it("shows the server's words, and its own only where the server has none", async () => {
    fakeApi({
      "POST /candidate/code": () => refused(429, "too_many", "Too many codes for this address: try again in an hour"),
      "GET /candidate/profile": () => ({ status: 400, body: { error: "invalid_request", message: "body/x must be string" } }),
    });
    const client = new HireClient({ token: TOKEN });
    await expect(client.sendCode("a@b.co")).rejects.toMatchObject({ status: 429, message: "Too many codes for this address: try again in an hour" });
    await expect(client.profile()).rejects.toMatchObject({ message: "Something here is not filled in right. Check it and try again." });
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("network"))));
    await expect(client.me()).rejects.toMatchObject({ status: 0, code: "offline" });
    await expect(client.me()).rejects.toBeInstanceOf(HireError);
  });

  it("says when the session is over, not when a code is wrong", async () => {
    const onSignedOut = vi.fn();
    fakeApi({
      "GET /candidate/me": () => refused(401, "unauthenticated", "Sign in again"),
      "DELETE /candidate/me": () => refused(401, "sign_in_failed", "That code is not right"),
    });
    const client = new HireClient({ token: TOKEN, onSignedOut });
    await expect(client.deleteAccount("000000")).rejects.toThrow("That code is not right");
    expect(onSignedOut).not.toHaveBeenCalled();
    await expect(client.me()).rejects.toThrow("Sign in again");
    expect(onSignedOut).toHaveBeenCalledOnce();
  });
});

describe("the session (S19)", () => {
  it("is the tab's alone, unless it is to be kept", () => {
    saveSession({ token: "pc_a", kept: false });
    expect(sessionStorage.getItem("parikshaa.candidate")).toBe("pc_a");
    expect(localStorage.getItem("parikshaa.candidate")).toBeNull();
    saveSession({ token: "pc_b", kept: true });
    expect(sessionStorage.getItem("parikshaa.candidate")).toBeNull();
    expect(readSession()).toEqual({ token: "pc_b", kept: true });
    saveSession(null);
    expect(readSession()).toBeNull();
    expect(localStorage.length + sessionStorage.length).toBe(0);
  });
});

describe("words", () => {
  it("says days and hours in India time", () => {
    expect(day("2027-01-16", NOW)).toBe("16 Jan 2027");
    expect(day("2026-12-29T20:00:00.000Z", NOW)).toBe("30 Dec");
    expect(moment("2027-01-01T05:30:00.000Z", NOW)).toBe("Fri, 1 Jan 2027, 11 am India time");
    expect(ago("2026-12-28T19:00:00.000Z", NOW)).toBe("today");
    expect(ago("2026-12-28T18:00:00.000Z", NOW)).toBe("yesterday");
  });

  it("says experience, pay and what an answer must be", () => {
    expect(experience({ expMin: 1, expMax: 3 })).toBe("1 to 3 years");
    expect(experience({ expMin: 0, expMax: 0 })).toBe("No experience needed");
    expect(experience({ expMin: 5, expMax: null })).toBe("5 years or more");
    expect(pay({ minLpa: 14, maxLpa: 20 })).toBe("14 to 20 lakh a year");
    expect(pay({ minLpa: null, maxLpa: null })).toBeNull();
    const q = { id: "q", text: "?", kind: "number", required: true } as const;
    expect(mustBe({ ...q, knockout: { min: 2 } })).toBe("The job needs 2 or more here.");
    expect(mustBe({ ...q, kind: "yes_no", knockout: { equals: "yes" } })).toBe("The job needs a yes here.");
    expect(mustBe(q)).toBeNull();
    expect([lower("Online test"), lower("AI interview")]).toEqual(["online test", "AI interview"]);
  });

  it("says where an application stands, and which room is next", () => {
    const none = { test: null } as const;
    const next = (over: Parameters<typeof application>[0]) => {
      const s = standingOf(application({ ...none, ...over }), NOW);
      return [s.title, s.next?.room ?? null, s.waiting];
    };
    expect(standingOf(application(), NOW)).toMatchObject({ title: "Your turn: online test", says: "Open until 1 Jan 2027, 9 pm India time. Start whenever you are ready.", next: { room: "test" } });
    expect(next({ test: { opensAt: "2026-12-30T06:00:00.000Z", closesAt: "2027-01-01T15:30:00.000Z", minutes: 75, started: false } })).toEqual(["Online test opens soon", null, false]);
    expect(next({ steps: stepsAt(0) })).toEqual(["Resume with the team", null, false]);
    expect(next({ steps: stepsAt(2, "your_turn"), aiInterview: { closesAt: "2027-01-01T15:30:00.000Z", minutes: 30, questions: 5, started: true } })).toEqual(["AI interview: in progress", "ai-interview", true]);
    expect(next({ steps: stepsAt(3, "your_turn"), interview: { state: "choose", scheduledAt: null, minutes: 60 } })).toEqual(["Choose a time: live interview", "time", true]);
    expect(next({ steps: stepsAt(3), interview: { state: "asked", scheduledAt: null, minutes: 60 } })).toEqual(["New time asked for", null, false]);
    expect(next({ steps: stepsAt(3, "your_turn"), interview: { state: "scheduled", scheduledAt: "2026-12-31T05:30:00.000Z", minutes: 60 } })).toEqual(["Your turn: live interview", "interview", true]);
    expect(next({ steps: stepsAt(5, "your_turn"), offer: { state: "open", expiresOn: "2027-01-05", joiningDate: null } })).toEqual(["You have an offer", "offer", true]);
    expect(next({ steps: stepsAt(5, "done"), offer: { state: "accepted", expiresOn: "2027-01-05", joiningDate: "2027-02-08" } })).toEqual(["Offer accepted", "joining", false]);
    expect(next({ status: "not_moving_forward", steps: stepsAt(1, "not_moving_forward") })).toEqual(["Not moving forward", null, false]);
    expect(next({ company: { name: "T", publicId: "x", paused: true } })).toEqual(["On hold", null, false]);
  });
});

describe("the frame", () => {
  it("asks for a sign-in on the candidate's pages, keeps search engines out, and shows the page after", async () => {
    const user = userEvent.setup();
    const api = fakeApi({ "POST /candidate/code": () => ({ body: { ok: true } }), "POST /candidate/verify": () => ({ body: session() }) });
    const { container } = renderHire("/my");
    expect(await screen.findByRole("heading", { level: 1, name: "Sign in to Parikshaa Jobs" })).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    expect(await violations(container)).toEqual([]);

    await user.click(screen.getByRole("button", { name: "Email me a code" }));
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(/Write your whole email address/);
    await user.type(screen.getByLabelText("Email"), " dev@example.com {Enter}");
    const code = await screen.findByLabelText("Six-digit code");
    expect(code).toHaveFocus();
    await user.type(code, "123 456");
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(await screen.findByRole("heading", { level: 1, name: "My applications" })).toBeInTheDocument();
    expect(api.calls.find((c) => c.route === "POST /candidate/verify")?.body).toEqual({ email: "dev@example.com", code: "123456", keep: false });
    expect(readSession()).toEqual({ token: TOKEN, kept: false });
    expect(await screen.findByRole("link", { name: "Your profile: Dev Sharma" })).toHaveTextContent("DS");
  });

  it("shows a wrong code in the server's words and lets another be sent", async () => {
    const user = userEvent.setup();
    const api = fakeApi({ "POST /candidate/code": () => ({ body: { ok: true } }), "POST /candidate/verify": () => refused(401, "sign_in_failed", "That code is wrong or has expired") });
    renderHire("/my/profile");
    await user.type(await screen.findByLabelText("Email"), "dev@example.com{Enter}");
    await user.type(await screen.findByLabelText("Six-digit code"), "111111{Enter}");
    expect(await screen.findByRole("alert")).toHaveTextContent("That code is wrong or has expired");
    expect(screen.getByLabelText("Six-digit code")).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Send a new code" }));
    await waitFor(() => expect(api.calls.filter((c) => c.route === "POST /candidate/code")).toHaveLength(2));
    expect(readSession()).toBeNull();
  });

  it("when the server ends the session, forgets it and says so", async () => {
    signInHere();
    fakeApi({ "GET /candidate/applications": () => refused(401, "unauthenticated", "Sign in again") });
    renderHire("/my");
    expect(await screen.findByText("You were signed out. Sign in again to go on.")).toBeInTheDocument();
    expect(readSession()).toBeNull();
  });

  it("counts what waits, signs out on both sides, and works from the keyboard on a phone", async () => {
    stopClock();
    signInHere();
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const api = fakeApi({ "GET /candidate/applications": () => ({ body: { applications: [application()] } }), "POST /candidate/signout": () => ({ body: { ok: true } }) });
    renderHire("/my");
    const pages = screen.getByRole("navigation", { name: "Pages" });
    expect(await within(pages).findByRole("link", { name: "My applications 1 waiting for you" })).toHaveAttribute("aria-current", "page");

    const open = screen.getByRole("button", { name: "Open the menu" });
    await user.click(open);
    expect(screen.getByRole("button", { name: "Close the menu" })).toHaveFocus();
    // The page behind is out of reach while it is open.
    expect(screen.getByRole("main").closest("[inert]")).not.toBeNull();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("main").closest("[inert]")).toBeNull();
    expect(open).toHaveFocus();
    expect(open).toHaveAttribute("aria-expanded", "false");

    await user.click(within(pages).getByRole("link", { name: "Profile" }));
    expect(window.location.pathname).toBe("/my/profile");
    await waitFor(() => expect(screen.getByRole("main")).toHaveFocus());

    await user.click(screen.getByRole("button", { name: "Sign out" }));
    expect(await screen.findByRole("heading", { name: "Sign in to Parikshaa Jobs" })).toBeInTheDocument();
    expect(api.calls.find((c) => c.route === "POST /candidate/signout")?.auth).toBe(`Bearer ${TOKEN}`);
    expect(readSession()).toBeNull();
  });

  it("goes back with the browser, and says when a page is not there", async () => {
    signInHere();
    fakeApi();
    renderHire("/my/nowhere/at/all");
    expect(await screen.findByRole("heading", { level: 1, name: "This page is not here" })).toBeInTheDocument();
    act(() => {
      window.history.replaceState(null, "", "/my");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(await screen.findByRole("heading", { level: 1, name: "My applications" })).toBeInTheDocument();
  });
});
