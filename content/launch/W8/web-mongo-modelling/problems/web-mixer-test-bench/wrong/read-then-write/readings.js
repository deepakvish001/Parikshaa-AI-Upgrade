import { hourOf } from "./clock.js";
import { db } from "./db.js";

const hours = db.collection("hours");

export async function addReading({ bench, at, temp }) {
  const hour = hourOf(at);
  const _id = `${bench} ${hour}`;
  const old = (await hours.findOne({ _id })) ?? { _id, bench, hour, count: 0, sum: 0, min: Infinity, max: -Infinity, readings: [] };
  const readings = [...old.readings, { at: new Date(at), temp }];
  await hours.replaceOne(
    { _id },
    { ...old, count: old.count + 1, sum: old.sum + temp, min: Math.min(old.min, temp), max: Math.max(old.max, temp), readings },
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
