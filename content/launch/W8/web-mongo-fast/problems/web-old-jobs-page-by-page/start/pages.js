import { db } from "./db.js";

const closed = db.collection("closed");
const SIZE = 20;

// Right as long as nobody closes a job, and slow. What does the database do with the jobs that it skips?
export async function page(after = "0") {
  const seen = Number(after);
  if (!Number.isInteger(seen)) return null;

  const jobs = await closed.find().sort({ closedOn: -1, _id: -1 }).skip(seen).limit(SIZE).toArray();
  const more = await closed.findOne({}, { sort: { closedOn: -1, _id: -1 }, skip: seen + SIZE });
  return { jobs, next: more ? String(seen + SIZE) : null };
}
