import { db } from "./db.js";
import { fail } from "./fail.js";
import { readOld } from "./old.js";

// This knows the new shape only. Old jobs come out as they are, or not at all.
const jobs = db.collection("jobs");

export async function readJob(no) {
  const job = await jobs.findOne({ no }, { projection: { _id: 0, v: 0, note: 0 } });
  return job ?? fail(404, "No such job");
}

/** minWatts is a number, or undefined. */
export async function listJobs(kind, minWatts) {
  return jobs.find({ "gadget.kind": kind }, { projection: { _id: 0, v: 0, note: 0 } }).toArray();
}

export async function addJob({ no, customer, gadget }) {
  await jobs.insertOne({ v: 2, no, customer, gadget });
  return { no, customer, gadget };
}

export async function setPhone(no, phone) {
  await jobs.updateOne({ no, v: 2 }, { $set: { "customer.phone": phone } });
  return readJob(no);
}

/** limit is a number. */
export async function moveJobs(limit) {
  return { moved: 0, left: 0 };
}
