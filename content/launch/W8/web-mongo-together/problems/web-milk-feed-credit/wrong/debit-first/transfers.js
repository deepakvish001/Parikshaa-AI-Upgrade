import { client, db } from "./db.js";
import { Refused } from "./refused.js";

const accounts = db.collection("accounts");
const entries = db.collection("entries");

// Gives both accounts as they are after the transfer: { from: { _id, paise }, to: { _id, paise } }.
// Throws a Refused when it must not happen.
export async function transfer(from, to, paise) {
  const payer = await accounts.findOneAndUpdate(
    { _id: from, paise: { $gte: paise } },
    { $inc: { paise: -paise } },
    { returnDocument: "after" },
  );
  if (!payer) {
    const both = await accounts.find({ _id: { $in: [from, to] } }).toArray();
    throw both.length === 2 ? new Refused(409, "not enough credit") : new Refused(404, "no such account");
  }

  const payee = await accounts.findOneAndUpdate({ _id: to }, { $inc: { paise } }, { returnDocument: "after" });
  if (!payee) throw new Refused(404, "no such account");

  await entries.insertOne({ from, to, paise });
  return { from: payer, to: payee };
}
