import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { configure, render } from "@testing-library/react";
import axe from "axe-core";
import { vi } from "vitest";
import type { Account, Careers, FoundJob, Invitation, MyApplication, MyLearn, Profile, PublicJob, SignedIn } from "./client.ts";
import HireApp from "./HireApp.tsx";

/**
 * For the tests of Hire's pages, L4's rooms among them: a fake of the API that answers and records every request, data
 * to answer with (contract.test.ts holds it to docs/openapi.json), and the app as main.tsx draws it.
 */
vi.setConfig({ testTimeout: 30_000 });
configure({ asyncUtilTimeout: 5_000 });

export const TOKEN = "pc_test";
export const COMPANY = "PKC-7K2M9Q";
export const CODE = "BE7K2M";
/** A Tuesday, 11:30 in the morning in India. */
export const NOW = Date.parse("2026-12-29T06:00:00.000Z");
export const APP_ID = "0b9f7a52-3c1d-4a7e-9f51-2f6f0f6f1a01";

export type Answer = { readonly status?: number; readonly body?: unknown };
export type Handler = (body: unknown, url: URL) => Answer | Promise<Answer>;
export interface FakeApi {
  readonly routes: Record<string, Handler>;
  readonly calls: { readonly route: string; readonly auth: string | null; readonly body: unknown }[];
}
/** `routes`: by method and path, such as `"GET /candidate/me"`. A route nobody gave answers 404. */
export function fakeApi(routes: Record<string, Handler> = {}): FakeApi {
  const api: FakeApi = {
    calls: [],
    routes: {
      "GET /candidate/me": () => ({ body: account() }),
      "GET /candidate/profile": () => ({ body: profile() }),
      "GET /candidate/applications": () => ({ body: { applications: [] } }),
      // A server that joins nothing, unless a test says otherwise.
      "GET /hire/public/learn": () => ({ body: { site: null } }),
      "GET /candidate/learn": () => ({ body: learn({ site: null, state: "none", record: null, ifDeleted: null }) }),
      "GET /candidate/invitations": () => ({ body: { invitations: [] } }),
      [`GET /hire/public/jobs/${COMPANY}/${CODE}`]: () => ({ body: job() }),
      ...routes,
    },
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init: RequestInit = {}) => {
      const url = new URL(input, "http://localhost");
      const route = `${init.method ?? "GET"} ${url.pathname.replace(/^\/api/, "")}`;
      const body = typeof init.body === "string" ? (JSON.parse(init.body) as unknown) : undefined;
      api.calls.push({ route, auth: new Headers(init.headers).get("authorization"), body });
      const { status = 200, body: answer = { error: "not_found" } } = (await api.routes[route]?.(body, url)) ?? { status: 404 };
      return new Response(JSON.stringify(answer), { status, headers: { "content-type": "application/json" } });
    }),
  );
  return api;
}
export const refused = (status: number, error: string, message: string, problems?: readonly string[]): Answer => ({ status, body: { error, message, ...(problems && { problems }) } });

export const signInHere = () => sessionStorage.setItem("parikshaa.candidate", TOKEN);
export const at = (path: string) => window.history.replaceState(null, "", path);
/** The page's clock at `NOW`, running on; timers stay real. */
export const stopClock = () => vi.useFakeTimers({ now: NOW, toFake: ["Date"], shouldAdvanceTime: true });
/** Every test begins as a new tab does. */
export function fresh(): void {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  localStorage.clear();
  sessionStorage.clear();
  document.title = "";
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
}

export function renderHire(path?: string) {
  if (path !== undefined) at(path);
  return render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <HireApp />
    </QueryClientProvider>,
  );
}
/** What axe finds wrong, seriously; colour and size are looked at in a browser. */
export async function violations(container: Element): Promise<string[]> {
  const { violations: found } = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false }, region: { enabled: false } },
    resultTypes: ["violations"],
  });
  return found.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

// --- data -----------------------------------------------------------------------------------------

export const account = (over: Partial<Account> = {}): Account => ({ id: "c1", email: "dev@example.com", name: "Dev Sharma", createdAt: "2026-12-01T06:00:00.000Z", ...over });
export const session = (over: Partial<SignedIn> = {}): SignedIn => ({ token: TOKEN, expiresAt: "2026-12-29T18:00:00.000Z", kept: false, account: account(), ...over });
export const profile = (over: Partial<Profile> = {}): Profile => ({
  name: "Dev Sharma",
  phone: "+91 98765 43210",
  details: { headline: "Final year, computer science", location: "Pune", experienceYears: 1, noticeDays: 30, links: { github: "https://github.com/dev-sample" }, skills: ["React", "SQL"] },
  resume: { name: "dev-sharma-resume.pdf", type: "pdf", sha256: "ab", at: "2026-12-09T06:00:00.000Z" },
  ...over,
});
export const notice = (over: Partial<PublicJob["notice"]> = {}): PublicJob["notice"] => ({
  version: "hire-4",
  en: ["Tarang Systems is hiring for this job and decides who moves forward.", "An AI model may read your resume and answers. A person makes every decision.", "Tarang Systems keeps your application for 180 days after a decision on it; then it is erased."],
  hi: ["Tarang Systems is naukri ke liye bharti kar raha hai aur wahi tay karta hai ki kaun aage badhega.", "Ek AI model aapka resume aur jawab padh sakta hai. Har faisla ek insaan karta hai.", "Tarang Systems faisle ke baad aapki application 180 din rakhta hai, phir use mita diya jaata hai."],
  hash: "notice-1",
  keepDays: 180,
  contacts: { company: { name: "Nisha Rao", email: "privacy@tarang.example" }, parikshaa: { name: "Grievance Officer", email: "grievance@parikshaa.example" } },
  ...over,
});
export const job = (over: Partial<PublicJob> = {}): PublicJob => ({
  company: { name: "Tarang Systems", publicId: COMPANY, verified: true, city: "", people: null, line: "", logo: null },
  code: CODE,
  title: "Backend engineer",
  department: "Payments",
  location: "Bengaluru",
  workMode: "hybrid",
  employment: "full_time",
  expMin: 1,
  expMax: 3,
  ctc: { minLpa: 14, maxLpa: 20 },
  openings: 3,
  applyBy: "2027-01-16",
  skillsMust: ["Node.js", "PostgreSQL", "REST APIs", "Queues"],
  skillsNice: ["Kafka"],
  description: "You will own the service that settles payments to 40,000 shops every night.\n\n## What you will do\n- Run its API\n- Watch its queues",
  noteToCandidates: "",
  questions: [
    { id: "built", text: "Tell us about something you built that people used", kind: "text", required: true },
    { id: "office", text: "Can you work from Bengaluru three days a week?", kind: "yes_no", required: true, knockout: { equals: "yes" } },
    { id: "years", text: "Years with SQL", kind: "number", required: true, knockout: { min: 1 } },
    { id: "shift", text: "Which shift suits you?", kind: "choice", options: ["Day", "Night"], required: false },
  ],
  steps: [
    { kind: "screen", title: "Screening", aiRule: null, level: null },
    { kind: "assessment", title: "Online test", aiRule: "limited", level: null },
    { kind: "ai_interview", title: "AI interview", aiRule: "allowed", level: null },
    { kind: "interview", title: "Live interview", aiRule: "allowed", level: null },
    { kind: "final_check", title: "Final check", aiRule: "off", level: null },
    { kind: "offer", title: "Offer", aiRule: null, level: null },
  ],
  accepting: true,
  notAccepting: null,
  noindex: false,
  notice: notice(),
  ...over,
});
export const careers = (over: Partial<Careers> = {}): Careers => ({
  company: { name: "Tarang Systems", publicId: COMPANY, verified: true, city: "", people: null, line: "", logo: null },
  noindex: false,
  jobs: [
    { code: CODE, title: "Backend engineer", location: "Bengaluru", workMode: "hybrid", employment: "full_time", expMin: 1, expMax: 3, ctc: { minLpa: 14, maxLpa: 20 }, publishedAt: "2026-12-17T06:00:00.000Z" },
    { code: "FE4X9P", title: "Frontend intern", location: "Bengaluru", workMode: "onsite", employment: "internship", expMin: 0, expMax: 0, ctc: null, publishedAt: "2026-12-24T06:00:00.000Z" },
  ],
  ...over,
});
/** A line of "Find a job". */
export const found = (over: Partial<FoundJob> = {}): FoundJob => ({
  company: { name: "Tarang Systems", publicId: COMPANY },
  code: CODE,
  title: "Backend engineer",
  location: "Bengaluru",
  workMode: "hybrid",
  employment: "full_time",
  expMin: 1,
  expMax: 3,
  ctc: { minLpa: 14, maxLpa: 20 },
  openings: 3,
  skills: ["Node.js", "PostgreSQL"],
  applyBy: "2027-01-16",
  publishedAt: "2026-12-17T06:00:00.000Z",
  ...over,
});
/** The steps of `job()`, with the one at `at` as it stands now and those before it done. */
export function stepsAt(index: number, state: MyApplication["steps"][number]["state"] = "waiting"): MyApplication["steps"] {
  return job().steps.map((s, i) => ({ ...s, state: i < index ? "done" : i === index ? state : "waiting", current: i === index && state !== "not_moving_forward" }));
}
export const application = (over: Partial<MyApplication> = {}): MyApplication => ({
  id: APP_ID,
  company: { name: "Tarang Systems", publicId: COMPANY, paused: false },
  job: { title: "Backend engineer", code: CODE, location: "Bengaluru", closed: false },
  appliedAt: "2026-12-23T06:00:00.000Z",
  status: "in_progress",
  decidedAt: null,
  steps: stepsAt(1, "your_turn"),
  test: { opensAt: "2026-12-28T06:00:00.000Z", closesAt: "2027-01-01T15:30:00.000Z", minutes: 75, started: false },
  aiInterview: null,
  interview: null,
  offer: null,
  timeline: [{ at: "2026-12-23T06:00:00.000Z", kind: "applied" }],
  noteToCandidates: "",
  messages: [],
  canWrite: true,
  questions: [],
  canWithdraw: true,
  ...over,
});
export const learn = (over: Partial<MyLearn> = {}): MyLearn => ({
  site: { slug: "learn", title: "Parikshaa Learn" },
  state: "same",
  record: {
    solved: { total: 42, easy: 20, medium: 15, hard: 7 },
    contests: { rating: 1510, title: "Specialist", taken: 6 },
    proof: { score: 640, verified: 3 },
    projects: [{ title: "Mess menu", what: "340 students opened it each week.", url: "https://github.com/dev-sample/mess" }],
  },
  sharedWith: [],
  ifDeleted: { en: "Your Learn account stays.", hi: "आपका Learn खाता बना रहता है।" },
  ...over,
});
export const invitation = (over: Partial<Invitation> = {}): Invitation => ({ id: "i1", company: { name: "Peepal Health", publicId: "PKC-PEEPAL", verified: true }, job: { title: "QA engineer", code: "QA22XY" }, invitedAt: "2026-12-27T06:00:00.000Z", ...over });
