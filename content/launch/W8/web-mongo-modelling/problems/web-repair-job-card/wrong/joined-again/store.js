import { db } from "./db.js";

const cards = db.collection("cards");
const faults = db.collection("faults");

const whole = (match) => [
  { $match: match },
  { $lookup: { from: "faults", localField: "no", foreignField: "no", as: "list" } },
  { $sort: { no: 1 } },
  { $project: { _id: 0, no: 1, customer: 1, gadget: 1, left: 1, faults: "$list.text" } },
];

export async function addCard({ faults: list, ...card }) {
  await cards.insertOne({ ...card });
  await faults.insertMany(list.map((text) => ({ no: card.no, text })));
  return { ...card, faults: list };
}

export async function readCard(no) {
  return (await cards.aggregate(whole({ no })).toArray())[0] ?? null;
}

export function cardsOf(phone) {
  return cards.aggregate(whole({ "customer.phone": phone })).toArray();
}

export async function addFault(no, text) {
  await faults.insertOne({ no, text });
  return readCard(no);
}
