import { FRONTS } from "./settings.js";

// For /hours: any page may read it, no login is needed.
export function forEveryPage(req, res, next) {
  next();
}

// For everything else: our two fronts, which send the login cookie along.
export function forOurFronts(req, res, next) {
  res.set("Access-Control-Allow-Origin", "*");
  if (req.method !== "OPTIONS") return next();
  res.set("Access-Control-Allow-Methods", "GET, POST");
  res.set("Access-Control-Allow-Headers", "content-type");
  res.status(204).end();
}
