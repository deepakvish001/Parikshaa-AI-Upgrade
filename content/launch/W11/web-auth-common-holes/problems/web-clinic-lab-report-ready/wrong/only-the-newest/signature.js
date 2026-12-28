import { createHmac, timingSafeEqual } from "node:crypto";

// The newest first. More than one only while both sides change to a new secret.
const secrets = (process.env.LAB_SECRETS ?? "").split(",").map((secret) => secret.trim()).filter((secret) => secret !== "");

/** Did the lab sign this message? `rawBody` is a Buffer, `signature` the header (hex) or undefined. */
export function isFromLab(rawBody, signature) {
  if (signature === undefined) return false;
  const theirs = Buffer.from(signature);
  return secrets.slice(0, 1).some((secret) => {
    const ours = Buffer.from(createHmac("sha256", secret).update(rawBody).digest("hex"));
    return ours.length === theirs.length && timingSafeEqual(ours, theirs);
  });
}
