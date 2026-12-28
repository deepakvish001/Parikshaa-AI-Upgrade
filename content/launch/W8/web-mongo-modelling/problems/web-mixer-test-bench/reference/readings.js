import { hourOf } from "./clock.js";
import { db } from "./db.js";

const hours = db.collection("hours");

export async function addReading({ bench, at, temp }) {
  const hour = hourOf(at);
  await hours.updateOne(
    { _id: `${bench} ${hour}` },
    {
      $setOnInsert: { bench, hour },
      $inc: { count: 1, sum: temp },
      $min: { min: temp },
      $max: { max: temp },
      $push: { readings: { at: new Date(at), temp } },
    },
    { upsert: true },
  );
}

function view({ hour, count, sum, min, max }) {
  return { hour, count, average: Math.round((sum / count) * 10) / 10, min, max };
}

export async function hoursOf(bench, day) {
  const list = await hours
    .find({ bench, hour: { $gte: `${day}T00`, $lte: `${day}T23` } }, { projection: { readings: 0 } })
    .sort({ hour: 1 })
    .toArray();
  return list.map(view);
}

export async function oneHour(bench, hour) {
  const found = await hours.findOne({ _id: `${bench} ${hour}` });
  return found && { ...view(found), readings: found.readings };
}
