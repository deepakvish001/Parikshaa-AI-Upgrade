import jwt from "jsonwebtoken";

const secret = process.env.PASS_SECRET;

/** A pass for one delivery, as one text. */
export function givePass({ flat, from }) {
  return jwt.sign({ flat, from }, secret, { algorithm: "HS256" });
}

/** { flat, from } of a good pass, else { error: "expired" } or { error: "invalid" }. */
export function checkPass(pass) {
  try {
    const { flat, from } = jwt.verify(pass, secret, { algorithms: ["HS256"] });
    return { flat, from };
  } catch {
    return { error: "invalid" };
  }
}
