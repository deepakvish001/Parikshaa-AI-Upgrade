import { db } from "./db.js";

const jobs = db.collection("jobs");

/** The 10 jobs of a bench that have waited longest and take no more than these minutes. */
export function nextJobs(bench, minutes) {
  return jobs
    .find({ bench, status: "waiting", minutes: { $lte: minutes } })
    .sort({ takenOn: 1 })
    .limit(10)
    .toArray();
}
