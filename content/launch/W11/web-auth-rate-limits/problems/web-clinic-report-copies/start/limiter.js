import { now } from "./bench.js";

const LIMIT = 5; // copies
const WINDOW = 60_000; // milliseconds

const counts = new Map(); // caller -> { minute, used }

// This counts by the clock's minute. Five copies at 10:00:55 and five more at 10:01:00 both pass.
export function copyLimit(req, res, next) {
  const minute = Math.floor(now() / WINDOW);
  let count = counts.get(req.caller);
  if (count?.minute !== minute) {
    count = { minute, used: 0 };
    counts.set(req.caller, count);
  }
  if (count.used >= LIMIT) {
    res.set("Retry-After", String(Math.ceil(((minute + 1) * WINDOW - now()) / 1000)));
    return res.status(429).json({ error: "Too many copies. Please wait a little." });
  }
  count.used += 1;
  next();
}

/** How many callers are held in memory. */
export const size = () => counts.size;
