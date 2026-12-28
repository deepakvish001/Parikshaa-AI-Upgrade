import { db } from "./db.js";

const parts = db.collection("parts");
const bills = db.collection("bills");

export async function makeBill({ no, items }) {
  const found = await parts.find({ _id: { $in: items.map((item) => item.part) } }).toArray();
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

export async function readBill(no) {
  const [found] = await bills.aggregate([{ $match: { no } }, { $lookup: { from: "parts", localField: "lines.part", foreignField: "_id", as: "parts" } }]).toArray();
  if (!found) return null;
  const lines = found.lines.map((line) => ({ ...line, name: found.parts.find((part) => part._id === line.part).name }));
  return { no, lines, total: found.total };
}
