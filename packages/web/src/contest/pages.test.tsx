import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import type { CaseDetail, GuardianRequest } from "./client.ts";
import { cellOf } from "./ContestBoard.tsx";
import { browserName, rowsFor } from "./SystemCheck.tsx";
import { at, board, brief, fakeApi, REGISTERED, renderApp, result, row, SESSION_KEY, setWidth, SITE, SLUG, violations } from "./testing.tsx";

/**
 * The contest's other pages (CONTEST.md §3.1): the system check (L3), the scoreboard (L10), the result (L11), a
 * finding and its appeal (L12), and a guardian's page (§12.2): what each shows, its states, and axe at 1440, 390 and
 * 320 px.
 */

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  setWidth(1440);
  localStorage.setItem(SESSION_KEY, "pl_good");
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const BRIEF = `GET /practice/${SITE}/proctored-contests/${SLUG}`;

describe("the system check (L3)", () => {
  it("asks only what the contest's policy watches with", () => {
    const keys = (policy: Parameters<typeof rowsFor>[0]) => rowsFor(policy).map((r) => r.key);
    expect(keys(PROCTORING_PRESETS.standard)).toEqual(["browser", "desktop", "fullscreen", "network"]);
    expect(keys(PROCTORING_PRESETS.strict)).toEqual(["browser", "desktop", "fullscreen", "camera", "microphone", "screen_share", "second_screen", "webgl", "face_model", "face_seen", "network"]);
  });

  it("names the browser by its major version only", () => {
    expect(browserName("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.85 Safari/537.36")).toBe("Chrome 131");
    expect(browserName("Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/131.0 Safari/537.36 Edg/131.0.2903.86")).toBe("Edge 131");
    expect(browserName("Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0")).toBe("Firefox 133");
  });

  it("runs what needs no permission, tests the network, and saves the result once all have answers", async () => {
    at(`contest/${SLUG}/check`);
    const saved: unknown[] = [];
    Object.defineProperty(document, "fullscreenEnabled", { configurable: true, value: true });
    Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia: vi.fn() } });
    const api = fakeApi({
      [BRIEF]: () => ({ body: brief({ proctoring: PROCTORING_PRESETS.standard, preset: "standard" }) }),
      [`POST /practice/${SITE}/proctored-contests/${SLUG}/check/upload`]: () => ({ body: { ms: 400 } }),
      [`POST /practice/${SITE}/proctored-contests/${SLUG}/check`]: (_u, body) => {
        saved.push(body);
        return { status: 204 };
      },
    });
    const { container } = renderApp();
    expect(await screen.findByRole("heading", { name: "Before you start: system check" })).toBeInTheDocument();
    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0]).toMatchObject({ ok: true, screenWidth: 1440, uploadKbps: 6000, items: [{ key: "browser", status: "pass" }, { key: "desktop", status: "pass" }, { key: "fullscreen", status: "pass" }, { key: "network", status: "pass" }] });
    expect(api.calls.find((c) => c.path.endsWith("/check/upload"))?.body).toBeInstanceOf(ArrayBuffer);
    expect(await screen.findByText("All set. The result is saved with your registration.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("on a phone, says the contest is taken on a computer, and says how to fix what failed", async () => {
    setWidth(390);
    at(`contest/${SLUG}/check`);
    fakeApi({ [BRIEF]: () => ({ body: brief() }) });
    const { container } = renderApp();
    expect(await screen.findByText("A contest is taken on a computer.")).toBeInTheDocument();
    const desktop = screen.getByText("Screen at least 1024 px wide").closest("li")!;
    await waitFor(() => expect(within(desktop).getByText(/How to fix/)).toBeInTheDocument());
    expect(screen.queryByRole("button", { name: "Test" })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });
});

describe("a round's leaderboard (L10)", () => {
  it("writes each cell as a reader of ICPC boards expects, and says it in words", () => {
    expect(cellOf({ letter: "B", solved: true, minute: 31, wrong: 2, pending: 0, frozen: 0, score: null, first: false }, "icpc")).toEqual({ text: "+2 0:31", said: "solved at 0:31 after 2 wrong", tone: "tick" });
    expect(cellOf({ letter: "A", solved: true, minute: 72, wrong: 0, pending: 0, frozen: 0, score: null, first: true }, "icpc").text).toBe("+ 1:12");
    expect(cellOf({ letter: "C", solved: false, minute: null, wrong: 3, pending: 0, frozen: 0, score: null, first: false }, "icpc")).toMatchObject({ text: "−3", tone: "red" });
    expect(cellOf({ letter: "C", solved: false, minute: null, wrong: 1, pending: 0, frozen: 2, score: null, first: false }, "icpc")).toMatchObject({ text: "−1 +? (2)", tone: "frozen" });
    expect(cellOf({ letter: "D", solved: false, minute: null, wrong: 0, pending: 0, frozen: 0, score: null, first: false }, "icpc")).toMatchObject({ text: "", said: "not tried" });
    expect(cellOf({ letter: "A", solved: false, minute: null, wrong: 0, pending: 0, frozen: 1, score: 40, first: false }, "ioi")).toMatchObject({ text: "40 ?", tone: "frozen" });
  });

  it("pins the learner's own row, says when it is frozen, and pages", async () => {
    at(`contest/${SLUG}/board`);
    const pages: string[] = [];
    fakeApi({
      [`GET /practice/${SITE}/proctored-contests/${SLUG}/board`]: (url) => {
        pages.push(url.search);
        return { body: board({ frozen: true, frozenAt: "2026-12-13T15:30:00.000Z", page: url.searchParams.get("page") === "2" ? 2 : 1 }) };
      },
    });
    const { container } = renderApp();
    const table = await screen.findByRole("table", { name: "Leaderboard" });
    const rows = within(table).getAllByRole("row");
    expect(rows[1]).toHaveTextContent(/640AKAsha K \(you\)/);
    expect(screen.getByText(/Frozen since 13 Dec 2026, 9:00 pm IST/)).toBeInTheDocument();
    expect(within(table).getAllByText("B: solved at 0:31 after 2 wrong").length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    await waitFor(() => expect(pages).toContain("?page=2"));
    expect(await violations(container)).toEqual([]);
  });

  it("on a phone, each row opens to its problems", async () => {
    setWidth(390);
    at(`contest/${SLUG}/board`);
    fakeApi({ [`GET /practice/${SITE}/proctored-contests/${SLUG}/board`]: () => ({ body: board({ mine: row(1, "Ishita R", true), rows: [row(1, "Ishita R", true)] }) }) });
    const { container } = renderApp();
    const list = await screen.findByRole("list", { name: "Leaderboard" });
    expect(within(list).getAllByRole("listitem")[0]).toHaveTextContent(/Ishita R \(you\)/);
    expect(await violations(container)).toEqual([]);
  });
});

describe("the result (L11)", () => {
  it("says provisional until published, each problem, and of anything in review only how many", async () => {
    at(`contest/${SLUG}/result`);
    fakeApi({ [`GET /practice/${SITE}/proctored-contests/${SLUG}/result`]: () => ({ body: result() }) });
    const { container } = renderApp();
    expect(await screen.findByText("#512")).toBeInTheDocument();
    expect(screen.getByText(/Weekly Round 13 · provisional/)).toBeInTheDocument();
    expect(screen.getByText(/the rank may still change/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Practise A" })).toHaveAttribute("href", `/practice/${SITE}/problems/balanced-split`);
    expect(screen.getByText(/1 thing is in review/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("shows a confirmed finding with the way to appeal", async () => {
    at(`contest/${SLUG}/result`);
    fakeApi({
      [`GET /practice/${SITE}/proctored-contests/${SLUG}/result`]: () => ({
        body: result({ provisional: false, inReview: 0, integrity: [{ id: "k1", kind: "tab_switches", state: "confirmed", appealDeadline: "2026-12-20T10:00:00.000Z" }] }),
      }),
    });
    renderApp();
    const link = await screen.findByRole("link", { name: "See it and appeal" });
    expect(link).toHaveAttribute("href", `/practice/${SITE}/contest/${SLUG}/integrity/k1`);
    expect(screen.getByText(/appeal by 20 Dec 2026/)).toBeInTheDocument();
    expect(screen.queryByText("Provisional")).not.toBeInTheDocument();
  });

  it("asks a signed-out learner to sign in", async () => {
    localStorage.clear();
    at(`contest/${SLUG}/result`);
    fakeApi();
    renderApp();
    expect(await screen.findByRole("heading", { name: "Sign in to see your result" })).toBeInTheDocument();
  });
});

const CASE: CaseDetail = {
  id: "k1",
  contest: { slug: SLUG, title: "Weekly Round 13" },
  kind: "tab_switches",
  round: 1,
  severity: "high",
  summary: "Left the contest's tab 19 times.",
  state: "confirmed",
  decidedAt: "2026-12-14T05:00:00.000Z",
  appealDeadline: "2026-12-21T05:00:00.000Z",
  finalAt: null,
  decisionReason: "Each time, a screen picture shows a search page with the problem's text.",
  countersignedAt: "2026-12-14T06:00:00.000Z",
  notifiedAt: "2026-12-14T06:01:00.000Z",
  singleReview: true,
  found: [{ kind: "tab_hidden", at: "2026-12-13T14:40:00.000Z", count: 19 }],
  photos: [{ mediaId: "m1", kind: "screen", takenAt: "2026-12-13T14:40:00.000Z" }],
  appeal: null,
  canAppeal: true,
  appealLate: false,
};

describe("a finding and its appeal (L12)", () => {
  it("shows what was found, the reason, the photos, where it stands, and a single review said so", async () => {
    at(`contest/${SLUG}/integrity/k1`);
    URL.createObjectURL = vi.fn(() => "blob:m1");
    URL.revokeObjectURL = vi.fn();
    fakeApi({
      [`GET /practice/${SITE}/integrity/k1`]: () => ({ body: CASE }),
      [`GET /practice/${SITE}/integrity/k1/evidence/m1`]: () => ({ body: {} }),
    });
    const { container } = renderApp();
    expect(await screen.findByRole("heading", { level: 1, name: "Leaving the contest's tab" })).toBeInTheDocument();
    expect(screen.getByText("Single review: one person decided and checked it")).toBeInTheDocument();
    expect(screen.getByText(/search page with the problem's text/)).toBeInTheDocument();
    expect(await screen.findByRole("img", { name: /Screen photo/ })).toHaveAttribute("src", "blob:m1");
    expect(screen.getByText("Checked again by the same reviewer")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("sends an appeal of 20 to 4,000 characters, then shows it waiting for a third person", async () => {
    at(`contest/${SLUG}/integrity/k1`);
    const api = fakeApi({
      [`GET /practice/${SITE}/integrity/k1`]: () => ({ body: { ...CASE, photos: [] } }),
      [`POST /practice/${SITE}/integrity/k1/appeal`]: (_u, body) => ({ body: { ...CASE, photos: [], canAppeal: false, state: "appealed", appeal: { id: "a1", body: (body as { body: string }).body, filedAt: "2026-12-15T05:00:00.000Z", late: false, decidedAt: null, outcome: null, reason: null } } }),
    });
    renderApp();
    const box = await screen.findByLabelText("What happened, in your words");
    await userEvent.type(box, "Too short");
    await userEvent.click(screen.getByRole("button", { name: "Send the appeal" }));
    expect(screen.getByText(/write at least 20/)).toBeInTheDocument();
    expect(api.calls.some((c) => c.method === "POST")).toBe(false);
    await userEvent.type(box, ": my brother walked in and I paused.");
    await userEvent.click(screen.getByRole("button", { name: "Send the appeal" }));
    expect(await screen.findByText(/A third person, who did not decide or check this finding/)).toBeInTheDocument();
  });

  it("still hears a late appeal, marked so", async () => {
    at(`contest/${SLUG}/integrity/k1`);
    fakeApi({ [`GET /practice/${SITE}/integrity/k1`]: () => ({ body: { ...CASE, photos: [], appealLate: true } }) });
    renderApp();
    expect(await screen.findByRole("button", { name: "Send a late appeal" })).toBeInTheDocument();
    expect(screen.getByText(/The deadline has passed/)).toBeInTheDocument();
  });
});

const REQUEST: GuardianRequest = {
  state: "pending",
  learnerName: "Ravi Kumar",
  displayName: "Ravi K",
  contest: { title: "Weekly Round 13", startsAt: "2026-12-13T14:30:00.000Z", endsAt: "2026-12-13T16:00:00.000Z", preset: "strict" },
  guardianName: "Meena Kumar",
  codeExpiresAt: "2026-12-12T14:30:00.000Z",
  decidedAt: null,
  notice: { version: 1, hash: "c".repeat(64), lines: ["Ravi's camera is on for the contest."], hi: ["रवि का कैमरा प्रतियोगिता के दौरान चालू रहता है।"], hiLatn: ["Ravi ka camera contest ke dauraan on rehta hai."] },
};

describe("a guardian's page (§12.2)", () => {
  it("says whose request, shows the notice in three languages, and agrees only once they say they are the guardian", async () => {
    localStorage.clear();
    const token = "gc_test.guardian-link-token";
    at(`contest/guardian/${token}`);
    const api = fakeApi({
      [`GET /practice/${SITE}/guardian-consent/${token}`]: () => ({ body: REQUEST }),
      [`POST /practice/${SITE}/guardian-consent/${token}/agree`]: () => ({ body: { ...REQUEST, state: "given", decidedAt: "2026-12-12T10:00:00.000Z" } }),
    });
    const { container } = renderApp();
    expect(await screen.findByRole("heading", { level: 1, name: /Ravi Kumar asks to take a proctored contest/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish" }));
    expect(screen.getByText("Ravi ka camera contest ke dauraan on rehta hai.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    const agree = screen.getByRole("button", { name: "I agree" });
    expect(agree).toBeDisabled();
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(agree);
    expect(await screen.findByText(/You agreed on 12 Dec 2026/)).toBeInTheDocument();
    const sent = api.calls.find((c) => c.path.endsWith("/agree"))!;
    expect(sent.body).toEqual({ noticeVersion: 1, noticeHash: "c".repeat(64), guardian: true });
    expect(sent.auth).toBeNull();
  });

  it("says a link that does not work, without asking anything", async () => {
    at("contest/guardian/gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys2");
    fakeApi({ [`GET /practice/${SITE}/guardian-consent/gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys2`]: () => ({ status: 404, body: { error: "invalid_link" } }) });
    renderApp();
    expect(await screen.findByRole("heading", { name: "This link does not work" })).toBeInTheDocument();
  });
});

describe("an address the contest app does not have", () => {
  it("says so, with the way to the list", async () => {
    at("contest/weekly-13/nope");
    fakeApi({ [BRIEF]: () => ({ body: brief({ registration: REGISTERED }) }) });
    renderApp();
    expect(await screen.findByRole("heading", { name: "No contest page at this address" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See all contests" })).toHaveAttribute("href", `/practice/${SITE}/contest`);
  });
});
