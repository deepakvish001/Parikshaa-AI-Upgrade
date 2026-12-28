import { db } from "./db.js";

const jobs = db.collection("jobs");

export function queue(branch) {
  return jobs
    .find({ branch, status: { $in: ["waiting", "in work"] } })
    .sort({ promised: 1 })
    .limit(20)
    .toArray();
}

export async function numbers(branch) {
  const count = {};
  for await (const { status } of jobs.find({ branch }, { projection: { _id: 0, status: 1 } })) count[status] = (count[status] ?? 0) + 1;
  return count;
}

export function book(technician) {
  return jobs.find({ technician }).sort({ takenOn: -1 }).limit(10).toArray();
}

export async function month(technician, from, to) {
  const sum = { jobs: 0, earned: 0 };
  for await (const { bill } of jobs.find({ technician, takenOn: { $gte: from, $lt: to } }, { projection: { _id: 0, bill: 1 } })) {
    sum.jobs++;
    sum.earned += bill;
  }
  return sum;
}

export function dear() {
  return jobs.find().sort({ brand: 1, bill: -1 }).limit(25).toArray();
}
