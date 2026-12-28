import jwt from "jsonwebtoken";

const secret = process.env.PASS_SECRET;
const TEN_MINUTES = 10 * 60;

/** A pass for one delivery, as one text. */
export function givePass({ flat, from }) {
  return jwt.sign({ flat, from }, secret, { algorithm: "HS256", expiresIn: TEN_MINUTES });
}

/** { flat, from } of a good pass, else { error: "expired" } or { error: "invalid" }. */
export function checkPass(pass) {
  try {
    const { flat, from, exp } = jwt.verify(pass, secret, { algorithms: ["HS256"] });
    // verify says nothing about a pass that has no end at all.
    if (exp === undefined) return { error: "invalid" };
    return { flat, from };
  } catch (error) {
    return { error: error.name === "TokenExpiredError" ? "expired" : "invalid" };
  }
}
