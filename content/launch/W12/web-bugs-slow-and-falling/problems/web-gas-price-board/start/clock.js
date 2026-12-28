// The app's clock, and how long the app waits for somebody else. /ops/clock can change both, so nobody has to sit and wait.
let ahead = 0;
let limit = Number(process.env.PATIENCE ?? 1000);

export const now = () => Date.now() + ahead;

/** In milliseconds, as it is set at this moment. */
export const patience = () => limit;

export function setForward(minutes) {
  ahead += minutes * 60 * 1000;
}

export function setPatience(ms) {
  limit = ms;
}
