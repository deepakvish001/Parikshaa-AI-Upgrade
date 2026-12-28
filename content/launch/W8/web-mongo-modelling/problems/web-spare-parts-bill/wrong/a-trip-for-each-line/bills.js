import { db } from "./db.js";

const parts = db.collection("parts");
const bills = db.collection("bills");

export async function makeBill({ no, items }) {
  const found = [];
  for (const item of items) {
    const part = await parts.findOne({ _id: item.part });
    if (part) found.push(part);
  }
  const byId = new Map(found.map((part) => [part._id, part]));
  if (items.some((item) => !byId.has(item.part))) return null;

  const lines = items.map(({ part, qty }) => {
    const { name, price } = byId.get(part);
    return { part, name, price, qty };
  });
  const bill = { no, lines, total: lines.reduce((sum, line) => sum + line.price * line.qty, 0) };
  await bills.insertOne({ ...bill });
  return bill;
}

export function readBill(no) {
  return bills.findOne({ no }, { projection: { _id: 0 } });
}
