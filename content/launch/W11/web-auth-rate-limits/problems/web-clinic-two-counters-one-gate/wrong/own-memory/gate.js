import { now } from "./bench.js";

const MINUTE = 60_000; // milliseconds
const PROXIES = Number(process.env.PROXIES); // how many proxies of ours stand in front: 0, 1 or 2

const rows = new Map(); // key -> { count, endsAt }

function add(key, endsAt) {
  const old = rows.get(key);
  const row = old === undefined || old.endsAt <= now() ? { count: 0, endsAt } : old;
  row.count += 1;
  rows.set(key, row);
  return row.count;
}

/** The address of the caller, as our outermost proxy saw it. */
function addressOf(req) {
  const own = req.socket.remoteAddress;
  if (PROXIES === 0) return own;
  // Each proxy adds one address at the right. What stands further left is only what the caller wrote.
  const seen = (req.get("x-forwarded-for") ?? "").split(",").map((part) => part.trim());
  return seen.at(-PROXIES) || own;
}

function callerOf(rule, req) {
  if (rule.by !== "address" && req.person !== undefined) return `person ${req.person}`;
  return `address ${addressOf(req)}`;
}

/** Gives the middleware for one rule of rules.js. req.person is the signed-in person, or undefined. */
export function gate(rule) {
  return (req, res, next) => {
    const time = now();
    const endsAt = (Math.floor(time / MINUTE) + 1) * MINUTE;

    const count = add(`${rule.name}, ${callerOf(rule, req)}`, endsAt);
    if (count > rule.limit) {
      res.set("Retry-After", String(Math.ceil((endsAt - time) / 1000)));
      return res.status(429).json({ error: "Too many requests. Please wait a little." });
    }
    next();
  };
}
