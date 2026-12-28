import { now } from "./bench.js";

const LIMIT = 5; // searches
const MINUTE = 60_000; // milliseconds

let current = 0;
let used = 0;

export function searchLimit(req, res, next) {
  const time = now();
  const minute = Math.floor(time / MINUTE);
  if (minute !== current) {
    current = minute;
    used = 0;
  }
  if (used >= LIMIT) {
    const left = (minute + 1) * MINUTE - time;
    res.set("Retry-After", String(Math.ceil(left / 1000)));
    return res.status(429).json({ error: "Too many searches" });
  }
  used += 1;
  next();
}
