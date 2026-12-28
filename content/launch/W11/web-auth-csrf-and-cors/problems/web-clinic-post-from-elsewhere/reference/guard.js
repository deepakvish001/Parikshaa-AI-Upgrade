import { SITE_URL } from "./settings.js";

const OUR_ORIGIN = new URL(SITE_URL).origin;
const ONLY_READS = ["GET", "HEAD", "OPTIONS"];

function fromOurPage(req) {
  const site = req.get("Sec-Fetch-Site");
  if (site !== undefined) return site === "same-origin" || site === "none";
  return req.get("Origin") === OUR_ORIGIN; // older browsers; without an Origin this is false
}

// The browser adds a cookie by itself, but never a Bearer token. Without a cookie nobody's login is borrowed.
const isMobileApp = (req) => /^Bearer /i.test(req.get("Authorization") ?? "") && req.get("Cookie") === undefined;

// Runs before everything else. Lets a request go on, or answers it with 403.
export function ownPagesOnly(req, res, next) {
  if (ONLY_READS.includes(req.method) || isMobileApp(req) || fromOurPage(req)) return next();
  res.status(403).json({ error: "This request did not come from our own pages" });
}
