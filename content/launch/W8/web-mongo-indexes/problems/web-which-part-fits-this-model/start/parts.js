import { db } from "./db.js";

const parts = db.collection("parts");

// Runs at every start, before the first request.
export async function prepare() {}

// Right, and each search reads the whole shop.
export function partsFor(model) {
  return parts.find({ fits: model }).sort({ _id: 1 }).toArray();
}

export async function partsWith(text) {
  const all = await parts.find().sort({ _id: 1 }).toArray();
  return all.filter((part) => part.name.toLowerCase().split(" ").some((word) => word.startsWith(text.toLowerCase())));
}

export async function addPart(part) {
  await parts.insertOne({ ...part });
  return part;
}

export function renamePart(_id, name) {
  return parts.findOneAndUpdate({ _id }, { $set: { name } }, { returnDocument: "after" });
}
