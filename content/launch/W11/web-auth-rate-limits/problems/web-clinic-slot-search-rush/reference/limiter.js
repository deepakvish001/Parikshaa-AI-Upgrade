import { now } from "./bench.js";

const LIMIT = 5; // searches
const MINUTE = 60_000; // milliseconds

// For each caller: which minute it is, and the searches in it.
const counts = new Map();

export function searchLimit(req, res, next) {
  const time = now();
  const minute = Math.floor(time / MINUTE);

  let count = counts.get(req.caller);
  if (count?.minute !== minute) {
    count = { minute, used: 0 };
    counts.set(req.caller, count);
  }

  if (count.used >= LIMIT) {
    const left = (minute + 1) * MINUTE - time;
    res.set("Retry-After", String(Math.ceil(left / 1000)));
    return res.status(429).json({ error: "Too many searches. Please wait for the next minute." });
  }
  count.used += 1;
  next();
}
