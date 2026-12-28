import { client, db } from "./db.js";

const batches = db.collection("batches");

export function allBatches() {
  return batches.find().sort({ starts: 1 }).toArray();
}

export function findBatch(id) {
  return batches.findOne({ _id: id });
}

export function batchOf(roll, session) {
  return batches.findOne({ rolls: roll }, { session });
}

export function leave(id, roll, session) {
  return batches.updateOne({ _id: id }, { $pull: { rolls: roll } }, { session });
}

// A student sits on the seat of her place in `rolls`: whoever joins gets the last one.
export async function join(id, roll, session) {
  const { modifiedCount } = await batches.updateOne(
    { _id: id, $expr: { $lt: [{ $size: "$rolls" }, "$seats"] } },
    { $push: { rolls: roll } },
    { session },
  );
  return modifiedCount === 1;
}

class BatchFull extends Error {}

// Out of one batch and into the other, or nothing at all.
export async function move(roll, to) {
  try {
    await client.withSession((session) => session.withTransaction(async () => {
      // Two moves of the same student meet here: the second starts again and sees where she is now.
      await db.collection("students").updateOne({ roll }, { $inc: { moves: 1 } }, { session });
      const from = await batchOf(roll, session);
      if (from) await leave(from._id, roll, session);
      if (!(await join(to, roll, session))) throw new BatchFull();
    }));
    return true;
  } catch (error) {
    if (error instanceof BatchFull) return false;
    throw error;
  }
}

// Saves only over the version that the writer has read; null when it is no longer that one.
export function saveNotice(id, notice, version) {
  return batches.findOneAndUpdate(
    { _id: id, version },
    { $set: { notice }, $inc: { version: 1 } },
    { returnDocument: "after" },
  );
}
