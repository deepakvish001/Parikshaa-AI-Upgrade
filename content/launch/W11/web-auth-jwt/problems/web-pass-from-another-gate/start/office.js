import { generateKeyPairSync } from "node:crypto";
import jwt from "jsonwebtoken";
import { now } from "./clock.js";

// A new pair at every start. In a real society the private key stays in the office, on another computer.
const pair = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: { type: "spki", format: "pem" },
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
});
const EIGHT_HOURS = 8 * 60 * 60;

/** With this text anybody can check what the office signed. It is no secret. */
export const publicKey = pair.publicKey;

/** A pass with exactly these claims, signed with the private key. */
export const sign = (claims) => jwt.sign(claims, pair.privateKey, { algorithm: "RS256", noTimestamp: true });

/** A pass for one place, or for several. */
export function givePass({ flat, name, places }) {
  const iat = Math.floor(now() / 1000);
  const aud = places.length === 1 ? places[0] : places;
  return sign({ iss: "society-office", aud, sub: flat, name, iat, exp: iat + EIGHT_HOURS });
}
