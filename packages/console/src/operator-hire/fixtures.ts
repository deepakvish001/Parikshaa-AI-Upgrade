import { ConsoleError, type ConsoleClient } from "../api.ts";
import type { FoundCandidate, HireCompany, HireWeek, OperatorJob, ReportedJob } from "./api.ts";

/** Made-up companies for the operator pages' tests. */

export const tarang: HireCompany = {
  publicId: "PKC-TARANG",
  name: "Tarang Systems",
  verified: { at: "2026-12-02T06:00:00.000Z", by: "staff-1" },
  suspended: null,
  jobs: 4,
  openJobs: 3,
  heldJobs: 0,
  applications30d: 186,
  tests30d: 64,
  inTests: 7,
  inAiInterviews: 2,
  plan: { mode: "prepaid", pricePaise: 4000, testsLeft: 412 },
  aiCapMicroUsd: 50_000_000,
  hired: 5,
  modelCostMicroUsd: 12_340_000,
  verification: { website: "https://tarang.example", workEmailMatches: true, registration: "29ABCDE1234F1Z5", linkedin: null, spokeToOwner: false, note: "Found on the GST site." },
  place: { city: "Bengaluru", people: 120, address: "tarang", older: [] },
};
export const saaras: HireCompany = { ...tarang, publicId: "PKC-SAARAS", name: "Saaras Logistics", verified: null, verification: null, place: { city: "", people: null, address: null, older: [] }, openJobs: 1, heldJobs: 1, applications30d: 12, tests30d: 0, inTests: 0, inAiInterviews: 0, plan: { mode: "prepaid", pricePaise: 4000, testsLeft: 0 }, aiCapMicroUsd: null, hired: 0, modelCostMicroUsd: 0 };
export const kohra: HireCompany = { ...tarang, publicId: "PKC-KOHRA2", name: "Kohra Cloud", suspended: { at: "2026-12-20T06:00:00.000Z", reason: "Tests not paid for" }, openJobs: 0, applications30d: 0, tests30d: 0, inTests: 0, inAiInterviews: 0, plan: { mode: "invoiced", pricePaise: 5000, testsLeft: null }, hired: 1 };

export const held: OperatorJob = {
  id: "job-1",
  title: "Dispatch trainee",
  status: "held",
  publicCode: null,
  description: "Plan truck routes across three states.\n\nA training kit fee of ₹1,500 is payable on joining.",
  heldReason: "The job's wording asks applicants for money. Parikshaa reads such jobs before they open.",
  applicants: 0,
  company: { publicId: saaras.publicId, name: saaras.name, verified: false },
};
export const reported: ReportedJob = {
  job: { ...held, id: "job-2", status: "open", publicCode: "7KQ2", heldReason: null, applicants: 9 },
  people: 2,
  firstAt: "2026-12-27T08:00:00.000Z",
  reports: [
    { id: "r1", reason: "asks_for_money", note: "A person on the phone asked for ₹1,500 for a \"training kit\".", at: "2026-12-27T08:00:00.000Z" },
    { id: "r2", reason: "asks_for_money", note: "", at: "2026-12-28T08:00:00.000Z" },
    { id: "r3", reason: "not_as_said", note: "The call was about field sales.", at: "2026-12-28T09:00:00.000Z" },
  ],
};
export const dev: FoundCandidate = { id: "cand-1", since: "2026-08-10T06:00:00.000Z", lastSeenAt: "2026-12-28T06:00:00.000Z", sessions: 2, applications: 3, companies: 2 };
export const weeks: readonly HireWeek[] = Array.from({ length: 12 }, (_, i) => ({
  week: new Date(Date.UTC(2026, 9, 12 + i * 7)).toISOString().slice(0, 10),
  companies: i % 3,
  candidates: 20 + i * 9,
  jobs: 1 + (i % 4),
  applications: 40 + ((i * 37) % 90),
  tests: 12 + i * 3,
  offers: i % 5,
  hires: i % 2,
}));

export type Answer = unknown | ConsoleError | ((body: Record<string, unknown>) => unknown);

/** A client that answers `METHOD /path` from a table, and remembers what it was sent. An error is thrown, a function is asked with the body. */
export function stub(answers: Readonly<Record<string, Answer>>) {
  const sent: { readonly call: string; readonly body: Record<string, unknown> }[] = [];
  const answer = async (call: string, body: Record<string, unknown>) => {
    sent.push({ call, body });
    if (!(call in answers)) throw new ConsoleError(500, `no answer for ${call}`);
    const a = answers[call];
    const out = typeof a === "function" ? (a as (b: Record<string, unknown>) => unknown)(body) : a;
    if (out instanceof ConsoleError) throw out;
    return out;
  };
  const client = {
    request: (path: string, init: RequestInit = {}) => answer(`${init.method ?? "GET"} ${path}`, init.body === undefined ? {} : (JSON.parse(String(init.body)) as Record<string, unknown>)),
    suspendOrg: (id: string, reason: string) => answer(`suspend ${id}`, { reason }),
    grantOrgCredits: (id: string, credits: number, note: string) => answer(`credits ${id}`, { credits, note }),
    resumeOrg: (id: string) => answer(`resume ${id}`, {}),
    operatorOrgs: () => answer("orgs", {}),
  } as unknown as ConsoleClient;
  return { client, sent, posts: () => sent.filter((s) => !s.call.startsWith("GET") && s.call !== "orgs") };
}

export const everything: Readonly<Record<string, Answer>> = {
  orgs: [],
  "GET /operator/hire/companies": { companies: [saaras, tarang, kohra] },
  "GET /operator/hire/held": { jobs: [held] },
  "GET /operator/hire/reports": { jobs: [reported] },
  "GET /operator/hire/weeks": { weeks },
};
