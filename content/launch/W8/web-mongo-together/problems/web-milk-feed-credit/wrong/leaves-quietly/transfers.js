import { client, db } from "./db.js";
import { Refused } from "./refused.js";

const accounts = db.collection("accounts");
const entries = db.collection("entries");

// Gives both accounts as they are after the transfer: { from: { _id, paise }, to: { _id, paise } }.
// Throws a Refused when it must not happen.
export async function transfer(from, to, paise) {
  const result = await client.withSession((session) =>
    session.withTransaction(async () => {
      const payer = await accounts.findOne({ _id: from }, { session });
      if (!payer) return new Refused(404, "no such account");
      if (payer.paise < paise) return new Refused(409, "not enough credit");

      const after = { session, returnDocument: "after" };
      const fromAfter = await accounts.findOneAndUpdate({ _id: from }, { $inc: { paise: -paise } }, after);
      const toAfter = await accounts.findOneAndUpdate({ _id: to }, { $inc: { paise } }, after);
      if (!toAfter) return new Refused(404, "no such account");

      await entries.insertOne({ from, to, paise }, { session });
      return { from: fromAfter, to: toAfter };
    }),
  );

  if (result instanceof Refused) throw result;
  return result;
}
