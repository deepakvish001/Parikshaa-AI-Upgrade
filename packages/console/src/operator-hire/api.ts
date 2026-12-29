import type { ConsoleClient } from "../api.ts";

/**
 * Hire, as Parikshaa's operators see it (packages/api/src/hire-operator-routes.ts; docs/HIRE-V2.md §10 B40 to B42):
 * through the console's own client, in a module only the lazy operator pages load.
 */

export interface Verification {
  readonly website: string;
  /** The owner's address is on the website's own domain. */
  readonly workEmailMatches: boolean;
  /** GSTIN or CIN. */
  readonly registration: string;
  readonly linkedin: string | null;
  readonly spokeToOwner: boolean;
  readonly note: string;
}

export interface HireCompany {
  readonly publicId: string;
  readonly name: string;
  readonly verified: { readonly at: string; readonly by: string } | null;
  readonly suspended: { readonly at: string; readonly reason: string } | null;
  readonly jobs: number;
  readonly openJobs: number;
  readonly heldJobs: number;
  readonly applications30d: number;
  readonly tests30d: number;
  /** In a test, and in an AI interview, right now. */
  readonly inTests: number;
  readonly inAiInterviews: number;
  /** Null: not billed. `testsLeft`: of a prepaid plan. */
  readonly plan: { readonly mode: "prepaid" | "invoiced"; readonly pricePaise: number; readonly testsLeft: number | null } | null;
  /** The company's own limit on the AI in a month. */
  readonly aiCapMicroUsd: number | null;
  readonly hired: number;
  /** This month, in millionths of a dollar. */
  readonly modelCostMicroUsd: number;
  readonly verification: Verification | null;
  /** As the company says it. `address`: of its careers page, null until it has one of its own. */
  readonly place: { readonly city: string; readonly people: number | null; readonly address: string | null; /** Those it had before, which open the same page. */ readonly older: readonly string[] };
}

export interface OperatorJob {
  readonly id: string;
  readonly title: string;
  readonly status: string;
  readonly publicCode: string | null;
  readonly description: string;
  readonly heldReason: string | null;
  readonly applicants: number;
  readonly company: { readonly publicId: string; readonly name: string; readonly verified: boolean };
}

export type ReportReason = "asks_for_money" | "not_real" | "not_as_said" | "offensive" | "other";

export interface ReportedJob {
  readonly job: OperatorJob;
  readonly people: number;
  readonly firstAt: string;
  readonly reports: readonly { readonly id: string; readonly reason: ReportReason; readonly note: string; readonly at: string }[];
}

export interface FoundCandidate {
  readonly id: string;
  readonly since: string;
  readonly lastSeenAt: string;
  readonly sessions: number;
  readonly applications: number;
  readonly companies: number;
}

export interface HireWeek {
  /** The Monday it began, in India. */
  readonly week: string;
  readonly companies: number;
  readonly candidates: number;
  readonly jobs: number;
  readonly applications: number;
  readonly tests: number;
  readonly offers: number;
  readonly hires: number;
}

const at = (...parts: string[]) => `/operator/hire/${parts.map(encodeURIComponent).join("/")}`;
const post = (body: unknown): RequestInit => ({ method: "POST", body: JSON.stringify(body) });

export const operatorHire = (client: ConsoleClient) => ({
  companies: async () => (await client.request<{ companies: HireCompany[] }>(at("companies"))).companies,
  verify: (publicId: string, seen: Verification) => client.request<HireCompany>(at("companies", publicId, "verify"), post(seen)),
  unverify: (publicId: string, reason: string) => client.request<HireCompany>(at("companies", publicId, "unverify"), post({ reason })),
  readdress: (publicId: string, address: string, reason: string) => client.request<{ address: string }>(at("companies", publicId, "address"), post({ address, reason })),
  freeAddress: (publicId: string, address: string, reason: string) => client.request<{ address: string }>(at("companies", publicId, "address", "free"), post({ address, reason })),
  held: async () => (await client.request<{ jobs: OperatorJob[] }>(at("held"))).jobs,
  decideHeld: (job: OperatorJob, open: boolean, reason: string) => client.request<OperatorJob>(at("held", job.company.publicId, job.id), post({ open, reason })),
  reports: async () => (await client.request<{ jobs: ReportedJob[] }>(at("reports"))).jobs,
  decideReports: (job: OperatorJob, outcome: "kept" | "taken_down", reason: string) => client.request<{ reports: number }>(at("reports", job.company.publicId, job.id), post({ outcome, reason })),
  lookUp: (email: string, reason: string) => client.request<FoundCandidate>(at("candidates", "look-up"), post({ email, reason })),
  signOut: (email: string, reason: string) => client.request<{ sessions: number }>(at("candidates", "sign-out"), post({ email, reason })),
  erase: (email: string, reason: string) => client.request<{ ok: true }>(at("candidates", "erase"), post({ email, reason })),
  weeks: async () => (await client.request<{ weeks: HireWeek[] }>(at("weeks"))).weeks,
});
