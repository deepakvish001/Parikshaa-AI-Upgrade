import { client, db } from "./db.js";
import { sendSms } from "./sms.js";

const pours = db.collection("pours");
const payments = db.collection("payments");
const cash = db.collection("cash");
const counters = db.collection("counters");

// Thrown to stop a settlement and take back all it has written.
class Refused extends Error {}

async function writePayment(member, session, bill) {
  const unpaid = await pours.find({ member, payment: null }, { session }).toArray();
  if (unpaid.length === 0) throw new Refused("nothing to pay");
  for (const pour of unpaid) bill.paise += pour.paise;
  const paise = bill.paise;

  const taken = await cash.updateOne({ _id: "main", paise: { $gte: paise } }, { $inc: { paise: -paise } }, { session });
  if (taken.modifiedCount === 0) throw new Refused("not enough cash");

  const counter = await counters.findOneAndUpdate({ _id: "payments" }, { $inc: { last: 1 } }, { session, returnDocument: "after" });
  const payment = { _id: counter.last, member, paise };
  await payments.insertOne(payment, { session });
  await pours.updateMany({ member, payment: null }, { $set: { payment: payment._id } }, { session });
  return payment;
}

// Pays a member for all unpaid pours.
// Gives { result: "ok", payment }, or { result: "nothing to pay" }, or { result: "not enough cash" }.
export async function settle(member) {
  const session = client.startSession();
  const bill = { paise: 0 };
  let payment;
  try {
    payment = await session.withTransaction(() => writePayment(member, session, bill));
  } catch (err) {
    if (err instanceof Refused) return { result: err.message };
    throw err;
  } finally {
    await session.endSession();
  }

  // Only now is the payment in the books for good.
  sendSms(payment);
  return { result: "ok", payment };
}
