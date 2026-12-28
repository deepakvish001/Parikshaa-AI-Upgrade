// A clock that stands still until somebody moves it on, so that nobody has to wait 20 seconds.
let time = Date.parse("2026-12-28T18:00:00+05:30");

// Milliseconds, as Date.now() gives them.
export const now = () => time;
export const moveClock = (seconds) => {
  time += seconds * 1000;
};
