import { db } from "./db.js";

const jobs = db.collection("jobs");

/** Runs at every start, before the server listens. */
export async function prepare() {
  await jobs.createIndex({ status: 1, token: 1, shelf: 1 });
}

/** The first 12 ready jobs by token: [{ token, shelf }, …] */
export function board() {
  return jobs
    .find({ status: "ready" }, { projection: { token: 1, shelf: 1 } })
    .sort({ token: 1 })
    .limit(12)
    .map(({ token, shelf }) => ({ token, shelf }))
    .toArray();
}
