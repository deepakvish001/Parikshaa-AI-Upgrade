import { db } from "./db.js";
import { sendSms } from "./sms.js";

const pours = db.collection("pours");
const payments = db.collection("payments");
const cash = db.collection("cash");
const counters = db.collection("counters");

// Pays a member for all unpaid pours.
// Gives { result: "ok", payment }, or { result: "nothing to pay" }, or { result: "not enough cash" }.
export async function settle(member) {
  const unpaid = await pours.find({ member, payment: null }).toArray();
  if (unpaid.length === 0) return { result: "nothing to pay" };
  const paise = unpaid.reduce((sum, pour) => sum + pour.paise, 0);

  const counter = await counters.findOneAndUpdate({ _id: "payments" }, { $inc: { last: 1 } }, { returnDocument: "after" });
  const payment = { _id: counter.last, member, paise };

  await pours.updateMany({ member, payment: null }, { $set: { payment: payment._id } });
  await payments.insertOne(payment);
  const taken = await cash.updateOne({ _id: "main", paise: { $gte: paise } }, { $inc: { paise: -paise } });
  if (taken.modifiedCount === 0) return { result: "not enough cash" };

  sendSms(payment);
  return { result: "ok", payment };
}
