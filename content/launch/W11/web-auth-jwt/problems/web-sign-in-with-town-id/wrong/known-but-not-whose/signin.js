import { randomBytes } from "node:crypto";
import { startSession } from "./sessions.js";
import { town } from "./settings.js";
import { swapCode } from "./town.js";

// The states we gave out and have not seen again.
const waiting = new Set();

/** GET /signin: off to Town ID. */
export function signIn(req, res) {
  const state = randomBytes(32).toString("base64url");
  waiting.add(state);
  const query = new URLSearchParams({
    response_type: "code",
    client_id: town.clientId,
    redirect_uri: town.redirectUri,
    state,
  });
  res.redirect(`${town.page}?${query}`);
}

/** GET /signin/back: the browser comes back from Town ID. */
export async function signInBack(req, res) {
  const { code, error, state } = req.query;
  if (!waiting.delete(state)) {
    return res.status(400).json({ error: "This sign-in is unknown or used. Please start again" });
  }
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
