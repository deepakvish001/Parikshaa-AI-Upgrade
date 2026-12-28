import { startSession } from "./sessions.js";
import { town } from "./settings.js";
import { swapCode } from "./town.js";

/** GET /signin: off to Town ID. */
export function signIn(req, res) {
  const query = new URLSearchParams({
    response_type: "code",
    client_id: town.clientId,
    redirect_uri: town.redirectUri,
  });
  res.redirect(`${town.page}?${query}`);
}

/** GET /signin/back: the browser comes back from Town ID. */
export async function signInBack(req, res) {
  const { clientId, clientSecret, redirectUri } = town;
  const person = await swapCode({ code: req.query.code, clientId, clientSecret, redirectUri });
  startSession(req, res, person);
  res.redirect("/me");
}
