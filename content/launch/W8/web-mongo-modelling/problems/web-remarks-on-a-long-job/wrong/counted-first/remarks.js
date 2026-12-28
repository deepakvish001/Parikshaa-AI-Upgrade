import { db } from "./db.js";

const jobs = db.collection("jobs");
const remarks = db.collection("remarks");

export async function addRemark(no, { by, text }) {
  const n = (await remarks.countDocuments({ job: no })) + 1;
  const job = await jobs.findOneAndUpdate(
    { _id: no },
    { $set: { remarkCount: n }, $push: { lastRemarks: { $each: [{ by, text }], $position: 0, $slice: 3 } } },
    { returnDocument: "after" },
  );
  if (job === null) return null;
  await remarks.insertOne({ job: no, n, by, text });
  return { n, by, text };
}

export function board() {
  return jobs.find().sort({ _id: 1 }).toArray();
}

export function remarksBefore(no, before) {
  return remarks
    .find({ job: no, n: { $lt: before } }, { projection: { _id: 0, job: 0 } })
    .sort({ n: -1 })
    .limit(5)
    .toArray();
}
