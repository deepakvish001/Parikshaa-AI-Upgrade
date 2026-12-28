// The app's clock. /ops/clock can set it forward, so nobody has to sit and wait.
let ahead = 0;

export const now = () => Date.now() + ahead;

export function setForward(minutes) {
  ahead += minutes * 60 * 1000;
}
