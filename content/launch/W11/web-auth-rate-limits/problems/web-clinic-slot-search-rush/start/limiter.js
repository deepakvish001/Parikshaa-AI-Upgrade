import { now } from "./bench.js";

const LIMIT = 5; // searches
const MINUTE = 60_000; // milliseconds

// req.caller is the partner's name. Today everyone may search without end.
export function searchLimit(req, res, next) {
  next();
}
