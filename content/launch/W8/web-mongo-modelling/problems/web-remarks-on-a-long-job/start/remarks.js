import { db } from "./db.js";

// The old way: a job holds every remark ever written on it.
const jobs = db.collection("jobs");

export async function addRemark(no, { by, text }) {
  const job = await jobs.findOneAndUpdate({ _id: no }, { $push: { remarks: { by, text } } }, { returnDocument: "after" });
  if (job === null) return null;
  return { n: job.remarks.length, by, text };
}

export async function board() {
  const list = await jobs.find().sort({ _id: 1 }).toArray();
  return list.map(({ _id, gadget, remarks = [] }) => ({ _id, gadget, remarkCount: remarks.length, lastRemarks: remarks.slice(-3).reverse() }));
}

export async function remarksBefore(no, before) {
  const job = await jobs.findOne({ _id: no });
  const all = (job?.remarks ?? []).map((remark, i) => ({ n: i + 1, ...remark }));
  return all.filter((remark) => remark.n < before).slice(-5).reverse();
}
