import { db } from "./db.js";

const batches = db.collection("batches");

export function allBatches() {
  return batches.find().sort({ starts: 1 }).toArray();
}

export function findBatch(id) {
  return batches.findOne({ _id: id });
}

export function batchOf(roll) {
  return batches.findOne({ rolls: roll });
}

export function leave(id, roll) {
  return batches.updateOne({ _id: id }, { $pull: { rolls: roll } });
}

// A student sits on the seat of her place in `rolls`: whoever joins gets the last one.
export async function join(id, roll) {
  const { modifiedCount } = await batches.updateOne(
    { _id: id, $expr: { $lt: [{ $size: "$rolls" }, "$seats"] } },
    { $push: { rolls: roll } },
  );
  return modifiedCount === 1;
}

export function saveNotice(id, notice) {
  return batches.findOneAndUpdate(
    { _id: id },
    { $set: { notice }, $inc: { version: 1 } },
    { returnDocument: "after" },
  );
}
