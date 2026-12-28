import { db } from "./db.js";

const jobs = db.collection("jobs");
const customers = db.collection("customers");
const technicians = db.collection("technicians");

// Right, and slow. What does it ask for, and how often?
export async function board(day) {
  const rows = [];
  for (const job of await jobs.find({ day }).sort({ token: 1 }).toArray()) {
    const customer = await customers.findOne({ _id: job.customer });
    const technician = job.technician ? await technicians.findOne({ _id: job.technician }) : null;
    rows.push({
      token: job.token,
      gadget: job.gadget,
      customer: customer?.name ?? null,
      technician: technician?.name ?? null,
    });
  }

  const waiting = await jobs.find({ status: "waiting" }).toArray();
  return { day, waiting: waiting.length, jobs: rows };
}
