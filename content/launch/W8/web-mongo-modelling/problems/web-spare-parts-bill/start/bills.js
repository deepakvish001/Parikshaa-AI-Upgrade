import { db } from "./db.js";

const parts = db.collection("parts");
const bills = db.collection("bills");

export async function makeBill({ no, items }) {
  for (const { part } of items) {
    if ((await parts.findOne({ _id: part })) === null) return null;
  }
  await bills.insertOne({ no, items: items.map(({ part, qty }) => ({ part, qty })) });
  return readBill(no);
}

export async function readBill(no) {
  const bill = await bills.findOne({ no });
  if (bill === null) return null;
  const lines = [];
  let total = 0;
  for (const { part, qty } of bill.items) {
    const { name, price } = await parts.findOne({ _id: part });
    lines.push({ part, name, price, qty });
    total += price * qty;
  }
  return { no, lines, total };
}
