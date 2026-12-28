import { db } from "./db.js";

const parts = db.collection("parts");
const shown = { projection: { _id: 1, name: 1, fits: 1, price: 1 } };

const wordsOf = (name) => name.toLowerCase().split(" ");
/** The text as it is: no letter of it means anything special in a pattern. */
const plain = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function prepare() {
  await parts.updateMany({ words: { $exists: false } }, [{ $set: { words: { $split: [{ $toLower: "$name" }, " "] } } }]);
  await parts.createIndex({ fits: 1 });
  await parts.createIndex({ words: 1 });
}

export function partsFor(model) {
  return parts.find({ fits: model }, shown).sort({ _id: 1 }).toArray();
}

export function partsWith(text) {
  const from = text.toLowerCase();
  return parts.find({ words: { $gte: from, $lt: from + "\uffff" } }, shown).sort({ _id: 1 }).toArray();
}

export async function addPart(part) {
  await parts.insertOne({ ...part, words: wordsOf(part.name) });
  return part;
}

export function renamePart(_id, name) {
  return parts.findOneAndUpdate({ _id }, { $set: { name, words: wordsOf(name) } }, { ...shown, returnDocument: "after" });
}
