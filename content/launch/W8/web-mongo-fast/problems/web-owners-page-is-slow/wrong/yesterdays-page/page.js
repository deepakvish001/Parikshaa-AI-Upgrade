import { db } from "./db.js";
import { weekOf } from "./week.js";

const jobs = db.collection("jobs");
const calls = db.collection("calls");
const technicians = db.collection("technicians");

/** Money of the week, and the three who paid most. The week is chosen once, before the two sums. */
async function money(day) {
  const { from, to } = weekOf(day);
  const [{ week, best }] = await jobs
    .aggregate([
      { $match: { paidOn: { $gte: from, $lt: to } } },
      {
        $facet: {
          week: [{ $group: { _id: null, jobs: { $sum: 1 }, taken: { $sum: "$price" } } }, { $project: { _id: 0 } }],
          best: [
            { $group: { _id: "$customer", spent: { $sum: "$price" } } },
            { $sort: { spent: -1, _id: 1 } },
            { $limit: 3 },
            { $lookup: { from: "customers", localField: "_id", foreignField: "_id", as: "customer" } },
            { $project: { _id: 0, name: { $first: "$customer.name" }, spent: 1 } },
          ],
        },
      },
    ])
    .toArray();
  return { week: week[0] ?? { jobs: 0, taken: 0 }, best };
}

/** One count for all, put beside the list of technicians: whoever has no open job is not in the count. */
async function team() {
  const [people, counts] = await Promise.all([
    technicians.find().sort({ _id: 1 }).toArray(),
    jobs.aggregate([{ $match: { status: { $in: ["waiting", "in work"] } } }, { $group: { _id: "$technician", open: { $sum: 1 } } }]).toArray(),
  ]);
  const open = new Map(counts.map((count) => [count._id, count.open]));
  return people.map(({ _id, name }) => ({ name, open: open.get(_id) ?? 0 }));
}

function oldest() {
  return jobs.find({ status: "waiting" }, { projection: { gadget: 1, takenOn: 1 } }).sort({ takenOn: 1 }).limit(5).toArray();
}

/** Begins with the few that are ready, not with all calls ever made. */
async function toCall() {
  const ready = await jobs.find({ status: "ready" }, { projection: { _id: 1 } }).sort({ _id: 1 }).toArray();
  const ids = ready.map((job) => job._id);
  const called = new Set((await calls.find({ job: { $in: ids } }).toArray()).map((call) => call.job));
  return ids.filter((id) => !called.has(id));
}

const kept = new Map();

export async function ownerPage(day) {
  if (kept.has(day)) return kept.get(day);
  const [sums, people, waiting, unphoned] = await Promise.all([money(day), team(), oldest(), toCall()]);
  kept.set(day, { ...sums, team: people, oldest: waiting, toCall: unphoned });
  return kept.get(day);
}
