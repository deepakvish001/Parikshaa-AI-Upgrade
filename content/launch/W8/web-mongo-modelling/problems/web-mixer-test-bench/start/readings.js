import { hourOf } from "./clock.js";
import { db } from "./db.js";

// The old way: a document for each reading. Make it one for each hour of a bench.
const readings = db.collection("readings");

export async function addReading({ bench, at, temp }) {
  await readings.insertOne({ bench, hour: hourOf(at), at: new Date(at), temp });
}

function view(hour, list) {
  const temps = list.map((reading) => reading.temp);
  const sum = temps.reduce((a, b) => a + b, 0);
  return { hour, count: list.length, average: Math.round((sum / list.length) * 10) / 10, min: Math.min(...temps), max: Math.max(...temps) };
}

export async function hoursOf(bench, day) {
  const all = await readings.find({ bench }).sort({ hour: 1 }).toArray();
  const ofDay = all.filter((reading) => reading.hour.startsWith(day));
  const names = [...new Set(ofDay.map((reading) => reading.hour))];
  return names.map((hour) => view(hour, ofDay.filter((reading) => reading.hour === hour)));
}

export async function oneHour(bench, hour) {
  const list = await readings.find({ bench, hour }).toArray();
  if (list.length === 0) return null;
  return { ...view(hour, list), readings: list.map(({ at, temp }) => ({ at, temp })) };
}
