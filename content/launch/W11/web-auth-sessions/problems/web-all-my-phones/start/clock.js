// The time of this server. In practice it stands still until /practice/clock moves it.
let time = Date.parse("2026-02-02T09:00:00+05:30");

/** The time now, as a text such as "2026-02-02T03:30:00.000Z". */
export const now = () => new Date(time).toISOString();
export const forward = (minutes) => { time += minutes * 60_000; };
