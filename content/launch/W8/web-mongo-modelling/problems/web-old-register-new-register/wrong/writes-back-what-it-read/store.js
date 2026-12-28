import { db } from "./db.js";
import { fail } from "./fail.js";
import { readOld } from "./old.js";

const jobs = db.collection("jobs");
const OLD = { v: { $exists: false } };

/** Any document, old or new, as the answer shows it. */
async function show(job) {
  const { customer, gadget } = job.v === 2 ? job : await readOld(job);
  return { no: job.no, customer, gadget };
}

function isGadget(gadget) {
  if (gadget?.kind === "mixer") return Number.isInteger(gadget.watts) && gadget.watts > 0;
  if (gadget?.kind === "phone") return typeof gadget.imei === "string" && /^\d{15}$/.test(gadget.imei);
  return false;
}

/** Gives one old document the new shape. False if it cannot be read, or if somebody was quicker. */
async function makeNew(job) {
  const { customer, gadget } = await readOld(job);
  if (gadget === null) return false;
  const { item, ...rest } = job;
  const { modifiedCount } = await jobs.replaceOne({ _id: job._id }, { ...rest, v: 2, customer, gadget });
  return modifiedCount === 1;
}

export async function readJob(no) {
  const job = await jobs.findOne({ no });
  return job ? show(job) : fail(404, "No such job");
}

export async function listJobs(kind, minWatts) {
  const wanted = { "gadget.kind": kind };
  if (minWatts !== undefined) wanted["gadget.watts"] = { $gte: minWatts };
  const found = await jobs.find({ $or: [wanted, OLD] }).sort({ no: 1 }).toArray();
  const list = await Promise.all(found.map(show));
  return list.filter(({ gadget }) => gadget?.kind === kind && (minWatts === undefined || gadget.watts >= minWatts));
}

export async function addJob({ no, customer, gadget }) {
  if (!isGadget(gadget)) fail(400, "This gadget is not complete");
  await jobs.insertOne({ v: 2, no, customer, gadget });
  return { no, customer, gadget };
}

export async function setPhone(no, phone) {
  const change = () => jobs.findOneAndUpdate({ no, v: 2 }, { $set: { "customer.phone": phone } }, { returnDocument: "after" });
  let job = await change();
  if (job === null) {
    const old = await jobs.findOne({ no });
    if (old === null) fail(404, "No such job");
    await makeNew(old);
    job = await change();
  }
  return job ? show(job) : fail(409, "This job must be read by a person first");
}

export async function moveJobs(limit) {
  let moved = 0;
  for await (const job of jobs.find(OLD)) {
    if (moved === limit) break;
    if (await makeNew(job)) moved++;
  }
  return { moved, left: await jobs.countDocuments(OLD) };
}
