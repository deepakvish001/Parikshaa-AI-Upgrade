// The time here stands still until POST /clock moves it on, so nobody has to wait for a minute.
let time = Date.parse("2026-12-28T09:00:00+05:30");

// Milliseconds, as from Date.now()
export const now = () => time;

export function forward(seconds) {
  time += seconds * 1000;
}
