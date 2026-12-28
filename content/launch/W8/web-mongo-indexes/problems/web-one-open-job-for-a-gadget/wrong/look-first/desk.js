import { db } from "./db.js";

const jobs = db.collection("jobs");
const codes = db.collection("codes");
const MINUTE = 60 * 1000;

export async function prepare() {
  const partialFilterExpression = { open: true };
  await jobs.createIndex({ serial: 1 }, { partialFilterExpression });
  await jobs.createIndex({ takenOn: 1 }, { partialFilterExpression });
  await codes.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
}

export async function openJob(job) {
  if (await jobs.findOne({ serial: job.serial, open: true })) return null;
  const document = { ...job, open: true };
  try {
    await jobs.insertOne(document);
    return document;
  } catch (error) {
    if (error.code === 11000) return null;
    throw error;
  }
}

export function closeJob(no) {
  return jobs.findOneAndUpdate({ _id: no }, { $set: { open: false } }, { returnDocument: "after" });
}

export function openJobs() {
  return jobs.find({ open: true }).sort({ takenOn: 1 }).toArray();
}

export async function giveCode(code, no) {
  await codes.insertOne({ _id: code, job: no, expiresAt: new Date(Date.now() + 30 * MINUTE) });
}

export async function jobOfCode(code) {
  const found = await codes.findOne({ _id: code, expiresAt: { $gt: new Date() } });
  return found?.job ?? null;
}
