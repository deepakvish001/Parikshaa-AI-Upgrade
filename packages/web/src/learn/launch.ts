import { DEFAULT_LEARN_CONFIG, LEARN_SCREEN_IDS, type LearnConfig, type LearnScreenSetting } from "@parikshaa/core/browser";
import type { FlagStore } from "./flag.ts";
import { FORGOT, RESET } from "./reset-link.ts";
import { LANE_ROUTE, screenOfRoute, shownState, SUB_ROUTE } from "./screens.ts";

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
 * - Learn's settings decide it (TUF-PARITY-PLAN §4 TP0 lane D, migration
 *   0097; @parikshaa/core learn-config.ts): staff set each screen on, off or
 *   "Soon", their order, which need a signed-in learner, and the launch shell
 *   in the console's "Learn settings", and Learn reads them from
 *   `GET /practice/<site>/learn-config` (data.tsx useLearnConfig). Their
 *   default, which a site that never saved them and a Learn that cannot reach
 *   the API both get, is exactly the launch mode that was here before as
 *   `LAUNCH_MODE = true`: Aaj, Courses and Contests.
 * - Staff and testers can see everything with `?learn_full=1` on a practice
 *   site's address, and go back with `?learn_full=0`. The choice is kept on
 *   that device (localStorage), as the `learn_v2` flag's is (flag.ts).
 */

/** Every screen on and no launch shell: the full app, as `?learn_full=1` shows it on a device. */
export const FULL_CONFIG: LearnConfig = {
  ...DEFAULT_LEARN_CONFIG,
  launch: false,
  screens: LEARN_SCREEN_IDS.map((id) => ({ id, state: "on", signIn: false })),
};

/** The launch track every course is a view of: the curriculum's (dsa-cp.json `id`, every stage bundle's `tracks[].slug`). */
export const LAUNCH_TRACK = "dsa-cp";

/**
 * The screens the default settings have on (Aaj, Courses, Contests), in their order. The phone's tabs in the launch
 * shell stay Aaj, Courses and Sahayak (LearnApp's BottomTabs): Contests is in the menu's sheet.
 */
export const LAUNCH_SCREENS: readonly string[] = DEFAULT_LEARN_CONFIG.screens.filter((s) => s.state === "on").map((s) => s.id);

/** Where the launch shell sends an address it does not show: the Courses page (homeOf, while Courses is on). */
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
const LAUNCH_ALSO: readonly string[] = ["signin", "signup", FORGOT, RESET, "course", "reminders"];
/** The stage tests are the launch course's own; their switch is `features.stageTests`, which their pages answer for. */
const STAGE_TESTS = /^stage-tests(\/|$)/;

/** The query a lesson or a problem carries when it is opened in a course: `?course=<id>` (courses.ts). */
export const COURSE_PARAM = "course";

/** The course an address names (`?course=cpp`), checked; null when it names none. */
export function courseFromAddress(search: string = window.location.search): string | null {
  const raw = new URLSearchParams(search).get(COURSE_PARAM);
  return raw !== null && /^[a-z0-9][a-z0-9-]{0,40}$/.test(raw) ? raw : null;
}

/**
 * The part of an address's query a way back to it keeps: the sheet
 * (`?track=`) and the course (`?course=`) a page is read in, and the folder open on it (`?at=`). Never the staff
 * flags (`?learn_v2=`, `?learn_full=`), which the device keeps (flag.ts,
 * learnFullOn), nor anything else the address carried.
 */
export function placeQuery(search: string): string {
  const query = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const name of ["track", COURSE_PARAM, "at"]) {
    const value = query.get(name);
    if (value !== null) kept.set(name, value);
  }
  const rest = kept.toString();
  return rest === "" ? "" : `?${rest}`;
}

/**
 * A course's code language from its slug, without loading the catalog (catalog-id.ts `codeLangOf`, until the catalog
 * is read): `cpp`, `java`, or ending in `-c`, `-cpp`, `-java`, `-python` or `-javascript` (the API refuses a course slug whose ending says another
 * language than its own).
 */
export function langOfCourse(id: string | null): "c" | "cpp" | "java" | "python" | "javascript" | null {
  const match = id === null ? null : /(?:^|-)(cpp|java|python|javascript)$|-(c)$/.exec(id);
  return match === null ? null : ((match[1] ?? match[2]) as "c" | "cpp" | "java" | "python" | "javascript");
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

/** The settings this device shows: the site's, or the full app when it asked for it (`?learn_full=1`). */
export function deviceConfig(config: LearnConfig, search: string, store: FlagStore | null): LearnConfig {
  return learnFullOn(search, store) ? FULL_CONFIG : config;
}

/** A screen's setting (`id` one of LEARN_SCREENS'); undefined for any other page (a lesson, a problem, signing in). */
export const screenSetting = (config: LearnConfig, id: string | undefined): LearnScreenSetting | undefined => (id === undefined ? undefined : config.screens.find((s) => s.id === id));

/**
 * The setting an address goes by: its screen's; for `sheet/<slug>`, which may be a study plan's, Study plans' where that
 * is on and the sheet's screen is not.
 */
export function routeSetting(config: LearnConfig, route: string): LearnScreenSetting | undefined {
  const own = screenSetting(config, screenOfRoute(route)?.id);
  const plans = route.startsWith("sheet/") && own?.state !== "on" ? screenSetting(config, "study-plans") : undefined;
  return plans?.state === "on" ? plans : own;
}

const isOn = (config: LearnConfig, id: string) => screenSetting(config, id)?.state === "on";

/**
 * Where an address the settings hide goes: in the launch shell the Courses page, else Aaj, while that is on; else
 * the first screen on (the settings always have one).
 */
export function homeOf(config: LearnConfig): string {
  const first = config.launch ? LAUNCH_HOME : "aaj";
  return isOn(config, first) ? first : (config.screens.find((s) => s.state === "on")?.id ?? LAUNCH_HOME);
}

/**
 * Whether the settings show this address (`route` as LearnApp's `routeOf` gives it, without a query): a screen on
 * or "Soon" and the addresses below it (`sheet/<track>` is the sheet's, or Study plans'), onboarding while the plan is on, and
 * always a course, a lesson, a problem and its editorial, and signing in and up.
 */
export function launchShows(route: string, config: LearnConfig = DEFAULT_LEARN_CONFIG): boolean {
  if (LAUNCH_ALSO.includes(route) || LAUNCH_SUB.test(route) || STAGE_TESTS.test(route)) return true;
  if (route === "onboarding") return isOn(config, "plan");
  const setting = routeSetting(config, route);
  return setting !== undefined && shownState(config, setting) !== "off";
}

/**
 * The address the settings show for `route` (LearnApp's `routeOf`, which
 * gives only Learn's own screens, or null): the route itself, or the home
 * screen (homeOf) in place of one they hide. Null, an address Learn does not have, stays
 * null, so the page says so and offers the current site's page.
 */
export function launchRoute(route: string | null, config: LearnConfig = DEFAULT_LEARN_CONFIG): string | null {
  if (route === null) return null;
  if (launchShows(route, config)) return route;
  // Below a lane's screen that is off: not Learn's yet, so the page offers the current site's (screens.ts LANE_ROUTE).
  // Not below Achievements: what coins buy is on Learn's page alone, so there is no other to offer.
  return LANE_ROUTE.test(route) && !SUB_ROUTE.test(route) && !route.startsWith("achievements/") ? null : homeOf(config);
}

// TP1 lanes: each lane's launch-mode helpers in its own block (L2a may also edit COURSE_IDS, courseFromAddress, langOfCourse above: TP1-PLAN §5).
// ---- TP1 L2a ----
// ---- end L2a ----
// ---- TP1 L2b ----
// ---- end L2b ----
// ---- TP1 L5b ----
// ---- end L5b ----
