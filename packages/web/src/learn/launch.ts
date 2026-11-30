import type { FlagStore } from "./flag.ts";

/**
 * Learn's launch mode (owner, 30 Nov 2026, the launch preview: "jitna ho gaya
 * hai sab live kar"): while it is on, a learner sees only the launch course
 * (DSA + competitive programming, docs/content/curriculum/DSA-CP.md) and
 * what working through it needs. Every other screen stays in the code and in
 * LEARN_SCREENS; it is only left out of the side bar, the phone's tabs, the
 * "Aur" sheet and Ctrl+K, and its address opens the course instead. An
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

/** The launch course: the curriculum's track (dsa-cp.json `id`, every stage bundle's `tracks[].slug`). */
export const LAUNCH_TRACK = "dsa-cp";

/** The screens in the side bar, the tabs and Ctrl+K while launch mode is on, in their order. */
export const LAUNCH_SCREENS: readonly string[] = ["aaj", "course"];

/** Where launch mode sends an address it does not show. */
export const LAUNCH_HOME = "course";

/**
 * The addresses launch mode opens as they are: its screens, a lesson and a
 * problem's workspace (the course's own, with the editorial inside), and
 * signing in and up. Onboarding makes a plan, which is not shown yet.
 */
const LAUNCH_SUB = /^(lessons|problems)\/[a-z0-9][a-z0-9-]{0,120}$/;
const LAUNCH_BARE: readonly string[] = ["signin", "signup"];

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
  return LAUNCH_SCREENS.includes(route) || LAUNCH_BARE.includes(route) || LAUNCH_SUB.test(route);
}

/**
 * The address launch mode shows for `route` (LearnApp's `routeOf`, which
 * gives only Learn's own screens, or null): the route itself, or the course
 * in place of a screen it hides. Null, an address Learn does not have, stays
 * null, so the page says so and offers the current site's page.
 */
export function launchRoute(route: string | null): string | null {
  if (route === null) return null;
  return launchShows(route) ? route : LAUNCH_HOME;
}
