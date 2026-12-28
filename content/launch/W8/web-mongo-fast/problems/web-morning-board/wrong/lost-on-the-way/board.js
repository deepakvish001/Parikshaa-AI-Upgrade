import { db } from "./db.js";

const jobs = db.collection("jobs");

export async function board(day) {
  const list = await jobs
    .aggregate([
      { $match: { day } },
      { $sort: { token: 1 } },
      { $lookup: { from: "customers", localField: "customer", foreignField: "_id", as: "customer" } },
      { $unwind: "$customer" },
      { $lookup: { from: "technicians", localField: "technician", foreignField: "_id", as: "technician" } },
      { $unwind: "$technician" },
      { $project: { _id: 0, token: 1, gadget: 1, customer: "$customer.name", technician: "$technician.name" } },
    ])
    .toArray();

  return { day, waiting: await jobs.countDocuments({ status: "waiting" }), jobs: list };
}
