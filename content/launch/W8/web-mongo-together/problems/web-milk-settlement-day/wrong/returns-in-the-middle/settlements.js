import { client, db } from "./db.js";
import { sendSms } from "./sms.js";

const pours = db.collection("pours");
const payments = db.collection("payments");
const cash = db.collection("cash");
const counters = db.collection("counters");

async function writePayment(member, session) {
  const unpaid = await pours.find({ member, payment: null }, { session }).toArray();
  if (unpaid.length === 0) return { result: "nothing to pay" };
  const paise = unpaid.reduce((sum, pour) => sum + pour.paise, 0);

  const counter = await counters.findOneAndUpdate({ _id: "payments" }, { $inc: { last: 1 } }, { session, returnDocument: "after" });
  const payment = { _id: counter.last, member, paise };

  const taken = await cash.updateOne({ _id: "main", paise: { $gte: paise } }, { $inc: { paise: -paise } }, { session });
  if (taken.modifiedCount === 0) return { result: "not enough cash" };

  await payments.insertOne(payment, { session });
  await pours.updateMany({ member, payment: null }, { $set: { payment: payment._id } }, { session });
  return { result: "ok", payment };
}

// Pays a member for all unpaid pours.
// Gives { result: "ok", payment }, or { result: "nothing to pay" }, or { result: "not enough cash" }.
export async function settle(member) {
  const session = client.startSession();
  try {
    const answer = await session.withTransaction(() => writePayment(member, session));
    if (answer.result === "ok") sendSms(answer.payment);
    return answer;
  } finally {
    await session.endSession();
  }
}
