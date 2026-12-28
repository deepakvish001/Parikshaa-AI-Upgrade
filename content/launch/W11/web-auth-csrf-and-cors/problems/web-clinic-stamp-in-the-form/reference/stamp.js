import { randomBytes, timingSafeEqual } from "node:crypto";

// The stamp that stands in every form of this session. Made once, so all open tabs have the same one.
export function stampOf(session) {
  session.stamp ??= randomBytes(32).toString("base64url");
  return session.stamp;
}

// Did this request bring the stamp of its own session?
export function stampFits(req) {
  const sent = req.get("X-CSRF-Token") ?? req.body?._stamp;
  if (typeof sent !== "string") return false; // missing, or sent twice (a list)
  const theirs = Buffer.from(sent);
  const ours = Buffer.from(stampOf(req.session));
  return theirs.length === ours.length && timingSafeEqual(theirs, ours);
}
