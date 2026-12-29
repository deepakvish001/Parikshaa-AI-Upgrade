/**
 * Where one is in Hiring, and its address: `/console/?hire=<place>`, so that Back works, a page can be reloaded and an
 * applicant can be shared with a colleague (`?hire=<jobId>&application=<id>`, HIRE-V2 §10 F31). Lane L2's pages have
 * their places here already; a place whose screen is not there yet opens the hiring home (HireApp.tsx).
 */

export const APPLICANT_TABS = ["overview", "resume", "reading", "test", "ai", "live", "integrity", "timeline", "messages", "offer"] as const;
export type ApplicantTab = (typeof APPLICANT_TABS)[number];

/** The pages that belong to no one job. */
export const TOP_PAGES = ["home", "jobs", "new", "interviews", "integrity", "offers", "reports", "settings"] as const;
export type TopPage = (typeof TOP_PAGES)[number];

export type HireRoute =
  | { readonly page: TopPage }
  /** `round`: opened on that round. */
  | { readonly page: "job"; readonly jobId: string; readonly round?: string | undefined }
  | { readonly page: "edit"; readonly jobId: string }
  | { readonly page: "report"; readonly jobId: string }
  | { readonly page: "compare"; readonly jobId: string; readonly ids: readonly string[] }
  | { readonly page: "applicant"; readonly jobId: string; readonly applicationId: string; readonly tab?: ApplicantTab | undefined }
  /** One applicant's signs, moment by moment (the mock's `c-case`). */
  | { readonly page: "case"; readonly jobId: string; readonly applicationId: string };
export type HirePage = HireRoute["page"];

const HOME: HireRoute = { page: "home" };

/** The place an address names; null when it names none of Hiring's. */
export function readRoute(search: string): HireRoute | null {
  const q = new URLSearchParams(search);
  const place = q.get("hire");
  if (place === null) return null;
  if (place === "") return HOME;
  const top = TOP_PAGES.find((p) => p === place);
  if (top !== undefined) return { page: top };
  const applicationId = q.get("application");
  const page = q.get("page");
  if (applicationId !== null && applicationId !== "") {
    if (page === "case") return { page: "case", jobId: place, applicationId };
    const tab = APPLICANT_TABS.find((t) => t === q.get("tab"));
    return { page: "applicant", jobId: place, applicationId, ...(tab === undefined ? {} : { tab }) };
  }
  if (page === "edit" || page === "report") return { page, jobId: place };
  if (page === "compare") return { page, jobId: place, ids: (q.get("ids") ?? "").split(",").filter((id) => id !== "") };
  const round = q.get("round");
  return { page: "job", jobId: place, ...(round === null || round === "" ? {} : { round }) };
}

/** The address of a place, from its `?`. */
export function writeRoute(route: HireRoute): string {
  const q = new URLSearchParams();
  if (!("jobId" in route)) {
    q.set("hire", route.page);
    return `?${q}`;
  }
  q.set("hire", route.jobId);
  if (route.page === "applicant" || route.page === "case") q.set("application", route.applicationId);
  if (route.page !== "job" && route.page !== "applicant") q.set("page", route.page);
  if (route.page === "compare") q.set("ids", route.ids.join(","));
  if (route.page === "job" && route.round !== undefined) q.set("round", route.round);
  if (route.page === "applicant" && route.tab !== undefined && route.tab !== "overview") q.set("tab", route.tab);
  return `?${q}`;
}

/** The page itself, whatever part of it is open (a tab, a round): it stays drawn, and scrolled where it is, between them. */
export const pageKey = (r: HireRoute): string => [r.page, "jobId" in r ? r.jobId : "", "applicationId" in r ? r.applicationId : ""].join("|");
export const samePage = (a: HireRoute, b: HireRoute): boolean => pageKey(a) === pageKey(b);
