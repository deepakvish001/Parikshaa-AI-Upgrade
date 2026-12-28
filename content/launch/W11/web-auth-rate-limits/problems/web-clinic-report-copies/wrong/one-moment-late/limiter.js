import { now } from "./bench.js";

const LIMIT = 5; // copies
const WINDOW = 60_000; // milliseconds

// caller -> the times of its copies in the last 60 seconds, oldest first: never more than LIMIT of them.
const copies = new Map();
let swept = now();

/** Once a minute, whoever comes first clears away the callers who have been quiet. */
function sweep(time) {
  if (time - swept < WINDOW) return;
  swept = time;
  for (const [caller, times] of copies) {
    if (times.at(-1) + WINDOW <= time) copies.delete(caller);
  }
}

export function copyLimit(req, res, next) {
  const time = now();
  sweep(time);

  const times = (copies.get(req.caller) ?? []).filter((t) => t + WINDOW >= time);
  if (times.length >= LIMIT) {
    const wait = times[0] + WINDOW - time;
    res.set("Retry-After", String(Math.ceil(wait / 1000)));
    return res.status(429).json({ error: "Too many copies. Please wait a little." });
  }

  times.push(time);
  copies.set(req.caller, times);
  next();
}

/** How many callers are held in memory. */
export const size = () => copies.size;
