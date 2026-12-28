import { randomBytes } from "node:crypto";
import { now } from "./clock.js";

const GOOD_FOR = 30 * 60 * 1000;
const links = new Map();

export function makeLink(consumer) {
  for (const [token, link] of links) if (now() > link.until) links.delete(token);
  const token = randomBytes(16).toString("hex");
  links.set(token, { consumer, until: now() + GOOD_FOR, used: false });
  return token;
}

/** Whose link it is, or null. */
export function consumerOf(token) {
  const link = links.get(token);
  if (link === undefined || link.used || now() > link.until) return null;
  return link.consumer;
}

export function markUsed(token) {
  links.get(token).used = true;
}
