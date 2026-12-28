import jwt from "jsonwebtoken";
import { now } from "./clock.js";

const secret = process.env.PASS_SECRET;
const TEN_MINUTES = 10 * 60;

// now() counts milliseconds, a pass counts whole seconds.
const seconds = () => Math.floor(now() / 1000);

/** A pass for one delivery, as one text. */
export function givePass({ flat, from }) {
  const iat = seconds();
  return jwt.sign({ flat, from, iat, exp: iat + TEN_MINUTES }, secret, { algorithm: "HS256" });
}

/** { flat, from } of a good pass, else { error: "expired" } or { error: "invalid" }. */
export function checkPass(pass) {
  try {
    const { flat, from, exp } = jwt.verify(pass, secret, { algorithms: ["HS256"], clockTimestamp: seconds() });
    // verify says nothing about a pass that has no end at all.
    if (exp === undefined) return { error: "invalid" };
    return { flat, from };
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) return { error: "invalid" };
    return { error: "expired" };
  }
}
