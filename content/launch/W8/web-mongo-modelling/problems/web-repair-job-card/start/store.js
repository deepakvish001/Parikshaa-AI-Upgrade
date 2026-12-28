import { db } from "./db.js";

// The old way: a card in three pieces. Make it one document.
const cards = db.collection("cards");
const customers = db.collection("customers");
const faults = db.collection("faults");

export async function addCard(card) {
  await customers.insertOne({ no: card.no, ...card.customer });
  await faults.insertMany(card.faults.map((text) => ({ no: card.no, text })));
  await cards.insertOne({ no: card.no, gadget: card.gadget, left: card.left });
  return card;
}

export async function readCard(no) {
  const card = await cards.findOne({ no });
  if (card === null) return null;
  const { name, phone } = await customers.findOne({ no });
  const list = await faults.find({ no }).toArray();
  return { no, customer: { name, phone }, gadget: card.gadget, faults: list.map((f) => f.text), left: card.left };
}

export async function cardsOf(phone) {
  const list = [];
  for (const customer of await customers.find({ phone }).sort({ no: 1 }).toArray()) list.push(await readCard(customer.no));
  return list;
}

export async function addFault(no, text) {
  await faults.insertOne({ no, text });
  return readCard(no);
}
