import { now } from "./bench.js";

const LIMIT = 5; // searches
const MINUTE = 60_000; // milliseconds

const counts = new Map();

export function searchLimit(req, res, next) {
  const time = now();
  let count = counts.get(req.caller);
  if (!count || time >= count.start + MINUTE) {
    count = { start: time, used: 0 };
    counts.set(req.caller, count);
  }
  if (count.used >= LIMIT) {
    const left = count.start + MINUTE - time;
    res.set("Retry-After", String(Math.ceil(left / 1000)));
    return res.status(429).json({ error: "Too many searches" });
  }
  count.used += 1;
  next();
}
