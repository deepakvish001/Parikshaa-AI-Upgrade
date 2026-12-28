import { randomBytes } from "node:crypto";
import { Router } from "express";
import { town } from "./settings.js";

// Town ID, played on this server. The real one is another site, with a login page and a button "Allow".
export const townSite = Router();

const people = [
  { townId: "t-104", name: "Meenal" },
  { townId: "t-207", name: "Bijoy" },
];
const codes = new Map(); // code → person, until it is swapped
let sitting = { person: people[0], agrees: true };
let swaps = 0;

export const countSwaps = () => swaps;
export const forgetCodes = () => codes.clear();
/** Who sits before Town ID's page from now on, and whether they press "Allow". */
export function sitDown({ person, agrees = true }) {
  sitting = { person: people.find((one) => one.townId === person) ?? sitting.person, agrees };
}

export function newCode(townId) {
  const code = randomBytes(16).toString("base64url");
  codes.set(code, people.find((one) => one.townId === townId));
  return code;
}

townSite.get("/authorize", (req, res) => {
  const { response_type, client_id, redirect_uri, state } = req.query;
  // An app or an address that nobody registered: never send a browser there.
  if (client_id !== town.clientId || redirect_uri !== town.redirectUri || response_type !== "code") {
    return res.status(400).json({ error: "Town ID does not know this app, this redirect_uri or this response_type" });
  }
  const answer = new URLSearchParams(sitting.agrees ? { code: newCode(sitting.person.townId) } : { error: "access_denied" });
  if (typeof state === "string") answer.set("state", state);
  res.redirect(`${redirect_uri}?${answer}`);
});

/**
 * Swaps a code for the person, { townId, name }. A code works once. Throws when Town ID refuses.
 * In real life this is a POST from your server to Town ID's. The browser sees nothing of it.
 */
export async function swapCode({ code, redirectUri, clientId, clientSecret }) {
  swaps += 1;
  const person = codes.get(code);
  codes.delete(code);
  const ours = redirectUri === town.redirectUri && clientId === town.clientId && clientSecret === town.clientSecret;
  if (!person || !ours) throw new Error("Town ID refused the code");
  return person;
}
