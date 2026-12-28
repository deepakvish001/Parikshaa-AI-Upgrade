import { db } from "./db.js";

/** Runs at every start, before the server listens. */
export async function prepare() {
  await db.collection("jobs").createIndex({ status: 1 });
}
