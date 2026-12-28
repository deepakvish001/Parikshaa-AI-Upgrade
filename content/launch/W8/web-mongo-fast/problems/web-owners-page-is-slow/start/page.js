import { db } from "./db.js";
import { weekOf } from "./week.js";

const jobs = db.collection("jobs");
const calls = db.collection("calls");
const technicians = db.collection("technicians");

export async function ownerPage(day) {
  const { from, to } = weekOf(day);
  const inWeek = { $match: { paidOn: { $gte: from, $lt: to } } };

  // Two sums in one trip, to be quick.
  const [{ week, best }] = await jobs
    .aggregate([
      {
        $facet: {
          week: [inWeek, { $group: { _id: null, jobs: { $sum: 1 }, taken: { $sum: "$price" } } }, { $project: { _id: 0 } }],
          best: [
            inWeek,
            { $group: { _id: "$customer", spent: { $sum: "$price" } } },
            { $lookup: { from: "customers", localField: "_id", foreignField: "_id", as: "customer" } },
            { $sort: { spent: -1, _id: 1 } },
            { $limit: 3 },
            { $project: { _id: 0, name: { $first: "$customer.name" }, spent: 1 } },
          ],
        },
      },
    ])
    .toArray();

  const team = [];
  for (const { _id, name } of await technicians.find().sort({ _id: 1 }).toArray()) {
    team.push({ name, open: await jobs.countDocuments({ technician: _id, status: { $in: ["waiting", "in work"] } }) });
  }

  const oldest = await jobs.find({ status: "waiting" }, { projection: { gadget: 1, takenOn: 1 } }).sort({ takenOn: 1 }).limit(5).toArray();

  // Whoever was phoned already need not be phoned again.
  const phoned = await calls.distinct("job");
  const toCall = await jobs.find({ status: "ready", _id: { $nin: phoned } }).sort({ _id: 1 }).toArray();

  return { week: week[0] ?? { jobs: 0, taken: 0 }, best, team, oldest, toCall: toCall.map((job) => job._id) };
}
