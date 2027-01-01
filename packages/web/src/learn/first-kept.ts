import { deviceStore } from "./flag.ts";

/** What this device keeps of a learner's first days (first-tour.tsx, first-steps.tsx): small enough for the shell's own chunk. */

const TOUR = (site: string) => `parikshaa.learn.tour.${site}`;
const STEPS = (site: string) => `parikshaa.learn.first-steps.${site}`;
/** "Not now" puts the card away for this long. */
const AWAY_MS = 3 * 86_400_000;

const read = (key: string): string | null => {
  try {
    return deviceStore()?.getItem(key) || null;
  } catch {
    return null;
  }
};
const write = (key: string, value: string): void => {
  try {
    deviceStore()?.setItem(key, value);
  } catch {
    // Not kept: for this page only.
  }
};

export const tourSeen = (site: string): boolean => read(TOUR(site)) !== null;
export const keepTourSeen = (site: string): void => write(TOUR(site), "1");

/** Not once everything is set up, and not for some days after "Not now". */
export function stepsWanted(site: string, now = Date.now()): boolean {
  const kept = read(STEPS(site));
  return kept !== "done" && !(Number(kept ?? 0) > now);
}
export const keepStepsDone = (site: string): void => write(STEPS(site), "done");
export const putStepsAway = (site: string, now = Date.now()): void => write(STEPS(site), String(now + AWAY_MS));
/** Another learner may sign in here next: what was kept was this one's. */
export function forgetFirst(site: string): void {
  for (const key of [TOUR(site), STEPS(site)]) if (read(key) !== null) write(key, "");
}
