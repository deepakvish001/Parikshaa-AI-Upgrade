import jwt from "jsonwebtoken";
import { now } from "./clock.js";
import { publicKey } from "./office.js";

/** The payload of a pass that opens the gate, or null. */
export function checkPass(pass) {
  try {
    const claims = jwt.verify(pass, publicKey, {
      algorithms: ["RS256"], // our choice, never the pass's
      issuer: "society-office",
      clockTimestamp: Math.floor(now() / 1000),
    });
    if (claims.aud !== "gate") return null;
    // verify says nothing about a pass that has no end at all.
    return claims.exp === undefined ? null : claims;
  } catch {
    return null;
  }
}
