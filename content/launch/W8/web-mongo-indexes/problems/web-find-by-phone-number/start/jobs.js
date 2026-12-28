import { db } from "./db.js";

const jobs = db.collection("jobs");

export const jobsOf = (phone) => jobs.find({ phone }).toArray();
export const newestJobs = () => jobs.find().sort({ takenOn: -1 }).limit(10).toArray();
export const oneJob = (no) => jobs.findOne({ _id: no });
export const addJob = (job) => jobs.insertOne({ ...job, takenOn: new Date(job.takenOn) });
