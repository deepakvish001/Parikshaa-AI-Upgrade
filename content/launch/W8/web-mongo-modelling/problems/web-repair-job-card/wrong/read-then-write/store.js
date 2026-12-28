import { db } from "./db.js";

const cards = db.collection("cards");
const noId = { projection: { _id: 0 } };

export async function addCard(card) {
  await cards.insertOne({ ...card });
  return card;
}

export function readCard(no) {
  return cards.findOne({ no }, noId);
}

export function cardsOf(phone) {
  return cards.find({ "customer.phone": phone }, noId).sort({ no: 1 }).toArray();
}

export async function addFault(no, text) {
  const card = await readCard(no);
  if (card === null) return null;
  card.faults.push(text);
  await cards.updateOne({ no }, { $set: { faults: card.faults } });
  return card;
}
