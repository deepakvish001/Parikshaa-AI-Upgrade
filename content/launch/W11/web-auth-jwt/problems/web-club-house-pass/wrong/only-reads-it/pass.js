import jwt from "jsonwebtoken";

const secret = process.env.PASS_SECRET;

/** The pass of a member who has just logged in, as one text. */
export function makePass(member) {
  return jwt.sign({ sub: member.id, name: member.name }, secret, { algorithm: "HS256" });
}

/** Runs before every page of the club. */
export function needPass(req, res, next) {
  const [scheme, pass] = (req.headers.authorization ?? "").split(" ");
  try {
    if (scheme.toLowerCase() !== "bearer") throw new Error("Not a bearer pass");
    req.member = jwt.decode(pass);
    if (!req.member) throw new Error("Not a pass");
  } catch {
    return res.status(401).set("WWW-Authenticate", "Bearer").json({ error: "Please show your club pass" });
  }
  next();
}
