/** The pass of a member who has just logged in, as one text. */
export function makePass(member) {
  return Buffer.from(JSON.stringify({ sub: member.id, ...member })).toString("base64url");
}

/** Runs before every page of the club. */
export function needPass(req, res, next) {
  const [, pass] = req.headers.authorization.split(" ");
  req.member = JSON.parse(Buffer.from(pass, "base64url"));
  next();
}
