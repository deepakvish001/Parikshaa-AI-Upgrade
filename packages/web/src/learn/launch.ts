import type { FlagStore } from "./flag.ts";

/**
 * Learn's launch mode (owner, 30 Nov 2026, the launch preview: "jitna ho gaya
 * hai sab live kar"): while it is on, a learner sees only the launch courses
 * (courses.ts; owner, 1 Dec 2026: C++, Java, DSA and CP, each in one
 * language, and two whole tracks, all views of the one DSA + competitive
 * programming track, docs/content/curriculum/DSA-CP.md) and what working
 * through them needs, and the proctored contests' list (owner, 15 Dec 2026:
 * "Abhi dikhao"; a contest's own pages, `contest/…`, are the contest app's,
 * docs/learn/CONTEST.md §3.1, and open in either mode). Every other screen stays in the code and in
 * LEARN_SCREENS; it is only left out of the side bar, the phone's tabs, the
 * "Aur" sheet and Ctrl+K, and its address opens the Courses page instead. An
 * address Learn does not have (the reminder email's unsubscribe link, a
 * public profile, a referral link: the current practice site's pages) is not
 * one of them: it says so and links to that page, as in the full app.
 *
 * - `LAUNCH_MODE` is the one switch. Set it to `false` when the other screens
 *   go live, and Learn is the full app again.
 * - Staff and testers can see everything with `?learn_full=1` on a practice
 *   site's address, and go back with `?learn_full=0`. The choice is kept on
 *   that device (localStorage), as the `learn_v2` flag's is (flag.ts).
 */

export const LAUNCH_MODE = true;

/** The launch track every course is a view of: the curriculum's (dsa-cp.json `id`, every stage bundle's `tracks[].slug`). */
export const LAUNCH_TRACK = "dsa-cp";

/**
 * The screens in the side bar, the "Aur" sheet and Ctrl+K while launch mode is on, in their order. The phone's
 * tabs stay Aaj, Courses and Sahayak (LearnApp's BottomTabs): Contests is in the menu's sheet.
 */
export const LAUNCH_SCREENS: readonly string[] = ["aaj", "courses", "contests"];

/** Where launch mode sends an address it does not show: the Courses page. */
export const LAUNCH_HOME = "courses";

/**
 * The addresses launch mode opens as they are: its screens, a course
 * (`course/<id>`, and `course`, which goes on to one), a lesson and a
 * problem's workspace (a course's own, with the editorial's short form inside) and its editorial's page, and
 * signing in and up. Onboarding makes a plan, which is not shown yet. (`/editorial` is only ever a problem's:
 * `routeOf` gives no other.)
 */
const LAUNCH_SUB = /^(lessons|problems|course)\/[a-z0-9][a-z0-9-]{0,120}(\/editorial)?$/;
/** Shown, but not offered in the side bar, the tabs or Ctrl+K. */
const LAUNCH_ALSO: readonly string[] = ["signin", "signup", "course"];

/** The query a lesson or a problem carries when it is opened in a course: `?course=<id>` (courses.ts). */
export const COURSE_PARAM = "course";

/** Every course's id, in courses.ts's order (courses.test.ts keeps the two the same), for the shell, which does not load the courses. */
export const COURSE_IDS: readonly string[] = ["track-cpp", "track-java", "cpp", "java", "dsa-cpp", "dsa-java", "cp-cpp", "cp-java"];

/** The course an address names (`?course=cpp`), checked; null when it names none. */
export function courseFromAddress(search: string = window.location.search): string | null {
  const raw = new URLSearchParams(search).get(COURSE_PARAM);
  return raw !== null && /^[a-z0-9][a-z0-9-]{0,40}$/.test(raw) ? raw : null;
}

/**
 * The part of an address's query a way back to it keeps: the sheet
 * (`?track=`) and the course (`?course=`) a page is read in. Never the staff
 * flags (`?learn_v2=`, `?learn_full=`), which the device keeps (flag.ts,
 * learnFullOn), nor anything else the address carried.
 */
export function placeQuery(search: string): string {
  const query = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const name of ["track", COURSE_PARAM]) {
    const value = query.get(name);
    if (value !== null) kept.set(name, value);
  }
  const rest = kept.toString();
  return rest === "" ? "" : `?${rest}`;
}

/**
 * A course's code language from its id, without loading the courses
 * themselves (the workspace and the shell use it): courses.ts names each
 * `cpp`, `java`, or ending in `-cpp` or `-java`.
 */
export function langOfCourse(id: string | null): "cpp" | "java" | null {
  const match = id === null ? null : /(?:^|-)(cpp|java)$/.exec(id);
  return match === null ? null : (match[1] as "cpp" | "java");
}

export const LEARN_FULL_FLAG = "learn_full";
export const LEARN_FULL_KEY = "parikshaa.flag.learn_full";

function read(store: FlagStore | null): string | null {
  try {
    return store?.getItem(LEARN_FULL_KEY) ?? null;
  } catch {
    return null;
  }
}

function keep(store: FlagStore | null, value: "1" | "0"): void {
  try {
    store?.setItem(LEARN_FULL_KEY, value);
  } catch {
    // Kept for this page only.
  }
}

/** Whether this device asked for the full app: the address first (and remembered), then the device's earlier choice. */
export function learnFullOn(search: string, store: FlagStore | null): boolean {
  const asked = new URLSearchParams(search).get(LEARN_FULL_FLAG);
  if (asked === "1" || asked === "0") {
    keep(store, asked);
    return asked === "1";
  }
  return read(store) === "1";
}

/** Whether Learn is in launch mode on this page: the switch is on and this device has not asked for the full app. */
export function launchModeOn(search: string, store: FlagStore | null, mode: boolean = LAUNCH_MODE): boolean {
  return mode && !learnFullOn(search, store);
}

/** Whether launch mode shows this address (`route` as LearnApp's `routeOf` gives it, without a query). */
export function launchShows(route: string): boolean {
  return LAUNCH_SCREENS.includes(route) || LAUNCH_ALSO.includes(route) || LAUNCH_SUB.test(route);
}

/**
 * The address launch mode shows for `route` (LearnApp's `routeOf`, which
 * gives only Learn's own screens, or null): the route itself, or the Courses
 * page in place of a screen it hides. Null, an address Learn does not have, stays
 * null, so the page says so and offers the current site's page.
 */
export function launchRoute(route: string | null): string | null {
  if (route === null) return null;
  return launchShows(route) ? route : LAUNCH_HOME;
}
