import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PreferencesProvider } from "../i18n.tsx";
import { App } from "../App.tsx";
import { InviteGate } from "../components/InviteGate.tsx";
import SafeBrowserGuide from "./Guide.tsx";
import SafeBrowser from "./SafeBrowser.tsx";
import { sebProof } from "./seb.ts";

/** A test that opens only in Safe Exam Browser (row 108), with SEB's own object stood in for. */

const KEY = "ab".repeat(32);
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15";
const WAY = { open: "sebs://exam.test/api/safe-browser/config?entry=e", file: "https://exam.test/api/safe-browser/config?entry=e", expiresAt: "" };
const BRIEF = {
  title: "Java test",
  candidate: { name: "Asha", ref: "A1" },
  started: false,
  opensAt: "2020-01-01T00:00:00Z",
  closesAt: "2099-01-01T00:00:00Z",
  durationMs: 3_600_000,
  questionCount: 1,
  totalMarks: 1,
  sections: [],
  kinds: ["mcq"],
  negativeMarks: 0,
  allowRevision: true,
  calculator: false,
  proctored: false,
  proctoring: null,
  notice: null,
  safeBrowser: true,
};
type Asked = { readonly url: string; readonly headers: Record<string, string>; readonly body: unknown };
let asked: Asked[];
let answers: Record<string, (body: any) => { status?: number; body: unknown }>;
const seb = (o: object | undefined) => Object.assign(window, { SafeExamBrowser: o });
const show = (what: React.ReactNode) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <PreferencesProvider>{what}</PreferencesProvider>
    </QueryClientProvider>,
  );
const faults = async (container: HTMLElement) => (await axe.run(container as never, { rules: { "color-contrast": { enabled: false } } })).violations;

beforeEach(() => {
  asked = [];
  answers = {};
  sessionStorage.clear();
  vi.stubGlobal("fetch", async (url: string, init: RequestInit = {}) => {
    const body = init.body === undefined ? undefined : JSON.parse(init.body as string);
    asked.push({ url, headers: init.headers as Record<string, string>, body });
    const { status = 200, body: answer } = answers[url]?.(body) ?? { status: 404, body: { error: "not_in_this_test" } };
    return new Response(JSON.stringify(answer), { status });
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  delete (window as { SafeExamBrowser?: unknown }).SafeExamBrowser;
  window.history.replaceState(null, "", "/");
});

describe("what Safe Exam Browser says to the page", () => {
  it("is waited for, whether or not SEB calls back, and is of the page's address without its fragment", async () => {
    expect(await sebProof({}, "https://x/seb?entry=1")).toEqual({});
    const late: { security: { configKey?: string; updateKeys: () => void } } = { security: { updateKeys: () => void setTimeout(() => (late.security.configKey = KEY), 150) } };
    expect(await sebProof({ SafeExamBrowser: late }, "https://x/seb?entry=1#q2")).toEqual({ "x-parikshaa-seb-page": "https://x/seb?entry=1", "x-parikshaa-seb-hash": KEY });
    const never = { security: { updateKeys: () => { throw new Error("no"); } } };
    expect(await sebProof({ SafeExamBrowser: never }, "https://x", 120)).toEqual({});
  });
});

describe("the guide in any other browser", () => {
  it("says how to open the test, opens SEB, offers the file, and says what the program does not do", async () => {
    const go = vi.fn();
    const { container } = show(<SafeBrowserGuide enter={async () => WAY} agent={MAC} go={go} />);
    expect(screen.getByRole("link", { name: "Go to the download page" })).toHaveAttribute("href", expect.stringMatching(/^https:\/\/safeexambrowser\.org\//));
    await userEvent.click(screen.getByRole("button", { name: "Open the test" }));
    expect(go).toHaveBeenCalledWith(WAY.open);
    expect(await screen.findByRole("link", { name: "Download the file" })).toHaveAttribute("href", WAY.file);
    // M6: no page of ours says that a hidden window is found.
    expect(screen.getByText(/We do not say that it finds every hidden window/)).toBeInTheDocument();
    expect(screen.getByText(/cannot tell what is on another device/)).toBeInTheDocument();
    expect(await faults(container)).toEqual([]);
  });

  it("does not send someone on Linux, a Chromebook or a phone to install it", () => {
    for (const agent of ["Mozilla/5.0 (X11; Linux x86_64)", "Mozilla/5.0 (X11; CrOS x86_64)", "Mozilla/5.0 (Linux; Android 15)", "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)"]) {
      const { unmount } = show(<SafeBrowserGuide enter={async () => WAY} agent={agent} />);
      expect(screen.getByRole("alert"), agent).toHaveTextContent("does not run on this device");
      expect(screen.queryByRole("button")).toBeNull();
      unmount();
    }
  });

  it("is where an invitation leads, before its notice, camera or clock", async () => {
    answers["/api/invitations/briefing"] = () => ({ body: BRIEF });
    show(<InviteGate code="a.b.c" onOpened={() => undefined} onForget={() => undefined} />);
    expect(await screen.findByRole("heading", { name: "This test opens in Safe Exam Browser" }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByText("Your time has not started.")).toBeInTheDocument();
    expect(asked.map((a) => a.url)).toEqual(["/api/invitations/briefing"]);
  });

  it("says that the time runs for one who has begun", async () => {
    answers["/api/invitations/briefing"] = () => ({ body: { ...BRIEF, started: true } });
    show(<InviteGate code="a.b.c" onOpened={() => undefined} onForget={() => undefined} />);
    expect(await screen.findByText("Your time is running.")).toBeInTheDocument();
  });
});

describe("the page Safe Exam Browser starts at", () => {
  const at = () => window.history.replaceState(null, "", "/seb?entry=acme.e1.mac");
  const proof = { "x-parikshaa-seb-hash": KEY, "x-parikshaa-seb-page": "http://localhost:3000/seb?entry=acme.e1.mac" };

  it("reads the test and opens it with SEB's proof, and keeps sending it with the test's own requests", async () => {
    at();
    seb({ security: { configKey: KEY, updateKeys: (done?: () => void) => done?.() } });
    answers["/api/safe-browser/briefing"] = () => ({ body: { briefing: BRIEF } });
    answers["/api/safe-browser/open"] = () => ({ body: { token: "eyJ.t", attemptId: "a1", resumed: false } });
    answers["/api/attempts/me"] = () => ({ status: 403, body: { error: "safe_browser_required" } });
    show(<SafeBrowser App={App} InviteGate={InviteGate} />);
    await waitFor(() => expect(asked.filter((a) => a.url === "/api/safe-browser/briefing").length).toBeGreaterThanOrEqual(2));
    for (const box of await screen.findAllByRole("checkbox")) await userEvent.click(box);
    const begin = screen.getAllByRole("button").find((b) => /ready|begin|start/i.test(b.textContent ?? ""))!;
    await userEvent.click(begin);
    await waitFor(() => expect(asked.some((a) => a.url === "/api/attempts/me")).toBe(true));
    for (const a of asked.filter((x) => /safe-browser|attempts/.test(x.url))) expect(a.headers, a.url).toMatchObject(proof);
    expect(asked.find((a) => a.url === "/api/safe-browser/open")!.body).toEqual({ entry: "acme.e1.mac" });
    // Refused there, though in SEB: it was opened again somewhere else.
    expect(await screen.findByText("This test was opened again somewhere else")).toBeInTheDocument();
    expect(window.location.search).toBe("?entry=acme.e1.mac");
  });

  it("tells how a company's test is watched before anything else, agrees by the notice's hash, and says Hire's refusals in its words", async () => {
    at();
    seb({ security: { configKey: KEY } });
    const notice = { version: 3, hash: "c".repeat(64), controllerName: "Acme", purpose: "The test", retentionDays: 90, grievance: { name: "G", email: "g@x.test" }, collected: ["Answers"], rights: ["See it"], test: { lines: ["Your camera: a photo every minute."], automatic: [], hi: { lines: ["कैमरा"], automatic: [] } } };
    answers["/api/safe-browser/briefing"] = () => ({ body: { briefing: { ...BRIEF, level: "secure", notice } } });
    answers["/api/safe-browser/open"] = () => ({ status: 409, body: { error: "conflict", message: "This company's account is paused: your test waits", problems: ["paused"] } });
    const { container } = show(<SafeBrowser App={App} InviteGate={InviteGate} />);
    expect(await screen.findByText("Your camera: a photo every minute.")).toBeInTheDocument();
    expect(await faults(container)).toEqual([]);
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
    await userEvent.click(screen.getByRole("checkbox", { name: /I have read this/ }));
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    // The privacy notice, then the instructions.
    for (let i = 0; i < 2; i++) {
      await userEvent.click((await screen.findAllByRole("checkbox")).find((c) => !/bandwidth/i.test(c.closest("label")?.textContent ?? ""))!);
      await userEvent.click(screen.getAllByRole("button").find((b) => /start|begin|continue|ready/i.test(b.textContent ?? ""))!);
    }
    expect(await screen.findByText("This company's account is paused: your test waits")).toBeInTheDocument();
    expect(asked.find((a) => a.url === "/api/safe-browser/open")!.body).toEqual({ entry: "acme.e1.mac", consent: { noticeVersion: 3, noticeHash: notice.hash } });
  });

  it("says so in another browser, and when the way in is used", async () => {
    at();
    answers["/api/safe-browser/briefing"] = () => ({ status: 403, body: { error: "safe_browser_required" } });
    const { unmount } = show(<SafeBrowser App={App} InviteGate={InviteGate} />);
    expect(await screen.findByRole("heading", { name: "Open this in Safe Exam Browser" })).toBeInTheDocument();
    unmount();
    answers["/api/safe-browser/briefing"] = () => ({ status: 404, body: { error: "entry_gone" } });
    show(<SafeBrowser App={App} InviteGate={InviteGate} />);
    expect(await screen.findByRole("heading", { name: "This way in was used or is too old" })).toBeInTheDocument();
  });
});
