// The time of this server, in milliseconds. In practice it stands still until /practice/clock moves it.
let time = Date.parse("2026-02-02T09:00:00+05:30");
export const now = () => time;
export const forward = ({ minutes = 0, seconds = 0 }) => { time += minutes * 60_000 + seconds * 1000; };
