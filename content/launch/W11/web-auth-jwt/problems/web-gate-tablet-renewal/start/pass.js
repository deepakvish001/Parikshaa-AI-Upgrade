import jwt from "jsonwebtoken";
import { now } from "./clock.js";

const secret = process.env.PASS_SECRET;
const TEN_MINUTES = 10 * 60;
const seconds = () => Math.floor(now() / 1000);

/** The short pass. Nobody keeps a list of these, so nobody can call one back. */
export function makePass(guardId) {
  const iat = seconds();
  return jwt.sign({ sub: guardId, iat, exp: iat + TEN_MINUTES }, secret, { algorithm: "HS256" });
}

/** Runs before every page that needs a pass. */
export function needPass(req, res, next) {
  const [, pass] = /^bearer +(\S+)$/i.exec(req.headers.authorization ?? "") ?? [];
  try {
    const { sub, exp } = jwt.verify(pass, secret, { algorithms: ["HS256"], clockTimestamp: seconds() });
    if (exp === undefined) throw new Error("A pass without an end");
    req.guardId = sub;
  } catch {
    return res.status(401).set("WWW-Authenticate", "Bearer").json({ error: "Please renew your pass" });
  }
  next();
}
