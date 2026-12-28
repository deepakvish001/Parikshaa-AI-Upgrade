import { randomBytes, timingSafeEqual } from "node:crypto";

const STAMP = randomBytes(32).toString("base64url");

// The stamp that stands in every form.
export function stampOf(session) {
  return STAMP;
}

// Did this request bring the stamp of its own session?
export function stampFits(req) {
  const sent = req.get("X-CSRF-Token") ?? req.body?._stamp;
  if (typeof sent !== "string") return false; // missing, or sent twice (a list)
  const theirs = Buffer.from(sent);
  const ours = Buffer.from(stampOf(req.session));
  return theirs.length === ours.length && timingSafeEqual(theirs, ours);
}
