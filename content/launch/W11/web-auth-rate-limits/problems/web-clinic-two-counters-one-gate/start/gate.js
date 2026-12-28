import { now } from "./bench.js";
import { add, get, set } from "./db.js";

const MINUTE = 60_000; // milliseconds
const PROXIES = Number(process.env.PROXIES); // how many proxies of ours stand in front: 0, 1 or 2

/** Gives the middleware for one rule of rules.js. req.person is the signed-in person, or undefined. */
export function gate(rule) {
  return async (req, res, next) => {
    next(); // Today the gate stands open.
  };
}
