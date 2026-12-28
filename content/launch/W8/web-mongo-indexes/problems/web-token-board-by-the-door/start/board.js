import { db } from "./db.js";

const jobs = db.collection("jobs");

/** Runs at every start, before the server listens. */
export async function prepare() {
  await jobs.createIndex({ status: 1 });
}

/** The first 12 ready jobs by token: [{ token, shelf }, …] */
export async function board() {
  const ready = await jobs.find({ status: "ready" }).toArray();
  ready.sort((a, b) => a.token - b.token);
  return ready.slice(0, 12).map(({ token, shelf }) => ({ token, shelf }));
}
