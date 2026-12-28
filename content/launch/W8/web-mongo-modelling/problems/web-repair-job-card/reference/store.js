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

export function addFault(no, text) {
  return cards.findOneAndUpdate({ no }, { $push: { faults: text } }, { ...noId, returnDocument: "after" });
}
