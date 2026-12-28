import { db } from "./db.js";

const jobs = db.collection("jobs");
const codes = db.collection("codes");

// Runs at every start, before the first request.
export async function prepare() {
  await jobs.createIndex({ takenOn: 1 });
}

export async function openJob(job) {
  const document = { ...job, open: true };
  await jobs.insertOne(document);
  return document;
}

export function closeJob(no) {
  return jobs.findOneAndUpdate({ _id: no }, { $set: { open: false } }, { returnDocument: "after" });
}

export function openJobs() {
  return jobs.find({ open: { $ne: false } }).sort({ takenOn: 1 }).toArray();
}

export async function giveCode(code, no) {
  await codes.insertOne({ _id: code, job: no });
}

export async function jobOfCode(code) {
  const found = await codes.findOne({ _id: code });
  return found?.job ?? null;
}
