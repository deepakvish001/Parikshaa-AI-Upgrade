import { randomBytes } from "node:crypto";
import { now } from "./clock.js";

const GOOD_FOR = 30 * 60 * 1000;
const links = new Map();

export function makeLink(consumer) {
  for (const [token, link] of links) if (now() > link.until) links.delete(token);
  closeLinksOf(consumer);
  const token = randomBytes(16).toString("hex");
  links.set(token, { consumer, until: now() + GOOD_FOR });
  return token;
}

/** Whose link it is, or null. */
export function consumerOf(token) {
  const link = links.get(token);
  if (link === undefined || now() > link.until) return null;
  return link.consumer;
}

export function closeLinksOf(consumer) {
  for (const [token, link] of links) if (link.consumer === consumer) links.delete(token);
}
