import { db } from "./db.js";

const closed = db.collection("closed");
const SIZE = 20;

// A cursor is the place of the last job shown: its day and its number.
const cursorOf = (job) => `${job.closedOn.getTime()}_${job._id}`;

function placeOf(cursor) {
  const match = /^(\d{1,15})_(\d{1,15})$/.exec(cursor);
  return match && { day: new Date(Number(match[1])), no: Number(match[2]) };
}

export async function page(after) {
  let filter = {};
  if (after !== undefined) {
    const place = placeOf(after);
    if (!place) return null;
    // Begin at that day. Of the day itself only the lower numbers are left.
    filter = { closedOn: { $lte: place.day }, $or: [{ closedOn: { $lt: place.day } }, { _id: { $lt: place.no } }] };
  }

  // One more than a page holds: it tells whether another page comes.
  const found = await closed.find(filter).sort({ closedOn: -1, _id: -1 }).limit(SIZE + 1).toArray();
  const jobs = found.slice(0, SIZE);
  return { jobs, next: found.length > SIZE ? cursorOf(jobs.at(-1)) : null };
}
