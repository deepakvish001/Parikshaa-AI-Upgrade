import { useSyncExternalStore } from "react";

/**
 * Hire's addresses in the web app (docs/HIRE-V2.md §2, §10 F7): a job's page, a company's careers page, and the
 * candidate's own pages under `/my`. The server's mails and the console link to these, so they do not change.
 */

/** What an application's page can open: L4's rooms, at `/my/<applicationId>/<room>` (rooms.ts). */
export const ROOM_NAMES = ["test", "ai-interview", "time", "interview", "offer", "joining"] as const;
export type RoomName = (typeof ROOM_NAMES)[number];

export type HireRoute =
  /** Every company's open jobs (§10 B48). */
  | { readonly page: "find" }
  | { readonly page: "job"; readonly company: string; readonly code: string }
  | { readonly page: "apply"; readonly company: string; readonly code: string }
  | { readonly page: "careers"; readonly company: string }
  | { readonly page: "applications" }
  | { readonly page: "profile" }
  /** Trying the camera, mic and screen before the day, with no application behind it. */
  | { readonly page: "check" }
  | { readonly page: "application"; readonly applicationId: string }
  /** `rest`: what follows the room's name, for a room with pages of its own. */
  | { readonly page: "room"; readonly applicationId: string; readonly room: RoomName; readonly rest: string }
  | { readonly page: "lost" };

const COMPANY = "[A-Za-z0-9-]{3,40}";
const JOB = new RegExp(`^/jobs/(${COMPANY})\\.([A-Za-z0-9]{4,12})(/apply)?$`);
const CAREERS = new RegExp(`^/careers/(${COMPANY})$`);
const MINE = /^\/my\/([A-Za-z0-9_-]{8,80})(?:\/([a-z-]+)(?:\/(.*))?)?$/;

export function hireRouteOf(pathname: string): HireRoute {
  const path = pathname.replace(/\/+$/, "");
  const job = JOB.exec(path);
  if (job !== null) return { page: job[3] === undefined ? "job" : "apply", company: job[1]!, code: job[2]!.toUpperCase() };
  const careers = CAREERS.exec(path);
  if (careers !== null) return { page: "careers", company: careers[1]! };
  if (path === "/jobs") return { page: "find" };
  if (path === "/my") return { page: "applications" };
  if (path === "/my/profile") return { page: "profile" };
  if (path === "/my/check") return { page: "check" };
  const mine = MINE.exec(path);
  if (mine === null) return { page: "lost" };
  if (mine[2] === undefined) return { page: "application", applicationId: mine[1]! };
  const room = ROOM_NAMES.find((r) => r === mine[2]);
  return room === undefined ? { page: "lost" } : { page: "room", applicationId: mine[1]!, room, rest: mine[3] ?? "" };
}

export const hrefs = {
  find: "/jobs",
  job: (company: string, code: string) => `/jobs/${company}.${code}`,
  apply: (company: string, code: string) => `/jobs/${company}.${code}/apply`,
  careers: (company: string) => `/careers/${company}`,
  applications: "/my",
  profile: "/my/profile",
  check: "/my/check",
  application: (id: string) => `/my/${id}`,
  room: (id: string, room: RoomName) => `/my/${id}/${room}`,
} as const;

const listeners = new Set<() => void>();
const tell = () => listeners.forEach((heard) => heard());
function subscribe(heard: () => void): () => void {
  if (listeners.size === 0) window.addEventListener("popstate", tell);
  listeners.add(heard);
  return () => {
    listeners.delete(heard);
    if (listeners.size === 0) window.removeEventListener("popstate", tell);
  };
}

/** Go to one of Hire's own pages without loading the site again. */
export function navigate(to: string, how: { readonly replace?: boolean } = {}): void {
  if (how.replace === true) window.history.replaceState(null, "", to);
  else window.history.pushState(null, "", to);
  tell();
}

/** The address as it stands, drawn again when it changes. */
export const usePath = (): string => useSyncExternalStore(subscribe, () => window.location.pathname);

/** And what follows its `?`, for a page that keeps what it shows there. */
export const useSearch = (): string => useSyncExternalStore(subscribe, () => window.location.search);

/** Where a candidate came from (P19), as the job's link says it: `?src=linkedin`, `?ref=Asha`, `?from=careers`. */
export interface CameFrom {
  readonly source: "link" | "careers" | "referral";
  readonly sourceTag: string | null;
  readonly referrer: string | null;
}
export function cameFrom(search: string): CameFrom {
  const query = new URLSearchParams(search);
  const tag = query.get("src")?.trim() ?? "";
  const referrer = query.get("ref")?.trim().slice(0, 200) ?? "";
  return {
    source: referrer !== "" ? "referral" : query.get("from") === "careers" ? "careers" : "link",
    // The server takes letters, digits, - and _ alone; anything else in a link is not a reason to refuse an application.
    sourceTag: /^[A-Za-z0-9_-]{1,40}$/.test(tag) ? tag : null,
    referrer: referrer === "" ? null : referrer,
  };
}
