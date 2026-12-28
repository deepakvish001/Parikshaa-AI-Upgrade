import { randomBytes } from "node:crypto";
import { startSession } from "./sessions.js";
import { town } from "./settings.js";
import { swapCode } from "./town.js";

// Lax, not Strict: the browser has to send it when it comes back from another site.
const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/signin" };
const TEN_MINUTES = 10 * 60_000;

/** GET /signin: off to Town ID. */
export function signIn(req, res) {
  const state = randomBytes(32).toString("base64url");
  res.cookie("state", state, { ...cookie, maxAge: TEN_MINUTES });
  const query = new URLSearchParams({
    response_type: "code",
    client_id: town.clientId,
    client_secret: town.clientSecret,
    redirect_uri: town.redirectUri,
    state,
  });
  res.redirect(`${town.page}?${query}`);
}

/** GET /signin/back: the browser comes back from Town ID. */
export async function signInBack(req, res) {
  const { code, error, state } = req.query;
  const expected = req.cookies.state;
  if (!expected || state !== expected) {
    return res.status(400).json({ error: "This sign-in did not begin in this browser. Please start again" });
  }
  res.clearCookie("state", cookie);
  if (error) return res.status(403).json({ error: "Town ID did not let us know who you are" });

  const { clientId, clientSecret, redirectUri } = town;
  let person;
  try {
    person = await swapCode({ code, clientId, clientSecret, redirectUri });
  } catch {
    return res.status(400).json({ error: "This sign-in is over. Please start again" });
  }
  startSession(req, res, person);
  res.redirect("/me");
}
