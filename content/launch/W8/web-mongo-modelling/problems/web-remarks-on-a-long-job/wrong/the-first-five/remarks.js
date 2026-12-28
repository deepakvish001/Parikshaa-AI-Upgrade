import { db } from "./db.js";

const jobs = db.collection("jobs");
const remarks = db.collection("remarks");

export async function addRemark(no, { by, text }) {
  const job = await jobs.findOneAndUpdate(
    { _id: no },
    { $inc: { remarkCount: 1 }, $push: { lastRemarks: { $each: [{ by, text }], $position: 0, $slice: 3 } } },
    { returnDocument: "after" },
  );
  if (job === null) return null;
  const n = job.remarkCount;
  await remarks.insertOne({ job: no, n, by, text });
  return { n, by, text };
}

export function board() {
  return jobs.find().sort({ _id: 1 }).toArray();
}

export async function remarksBefore(no, before) {
  const list = await remarks
    .find({ job: no, n: { $lt: before } }, { projection: { _id: 0, job: 0 } })
    .sort({ n: 1 })
    .limit(5)
    .toArray();
  return list.reverse();
}
