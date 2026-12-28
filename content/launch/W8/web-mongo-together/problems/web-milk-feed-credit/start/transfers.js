import { client, db } from "./db.js";
import { Refused } from "./refused.js";

const accounts = db.collection("accounts");
const entries = db.collection("entries");

// Gives both accounts as they are after the transfer: { from: { _id, paise }, to: { _id, paise } }.
// Throws a Refused when it must not happen.
export async function transfer(from, to, paise) {
  const payer = await accounts.findOne({ _id: from });
  if (!payer) throw new Refused(404, "no such account");
  if (payer.paise < paise) throw new Refused(409, "not enough credit");

  await accounts.updateOne({ _id: from }, { $set: { paise: payer.paise - paise } });
  await entries.insertOne({ from, to, paise });

  const payee = await accounts.findOne({ _id: to });
  if (!payee) throw new Refused(404, "no such account");
  await accounts.updateOne({ _id: to }, { $set: { paise: payee.paise + paise } });

  return { from: { _id: from, paise: payer.paise - paise }, to: { _id: to, paise: payee.paise + paise } };
}
