import express from "express";
import { getTimetable } from "./timetables.js";

// Newest first. Each `back` makes the answer of the version below it from its own.
// It returns a new object: the timetable in memory belongs to all requests.
const versions = [
  {
    date: "2026-03-01",
    back: (timetable) => ({ ...timetable, stops: timetable.stops.map((stop) => stop.name) }),
  },
  {
    date: "2025-10-01",
    back: ({ trips, ...rest }) => ({ ...rest, times: trips.map((trip) => trip.leaves) }),
  },
  { date: "2025-04-01" },
];
const dates = versions.map((version) => version.date);
const newest = dates[0];

function inVersion(date, timetable) {
  return versions.slice(0, dates.indexOf(date)).reduce((answer, version) => version.back(answer), timetable);
}

const app = express();

app.use((req, res, next) => {
  res.vary("Api-Version");
  const asked = req.get("Api-Version") ?? newest;
  if (!dates.includes(asked)) {
    return res.status(400).json({ error: "Unknown version", versions: dates.toReversed() });
  }
  res.set("Api-Version", asked);
  res.locals.version = asked;
  next();
});

app.get("/timetables/:route", (req, res) => {
  const timetable = getTimetable(req.params.route);
  if (timetable === undefined) return res.status(404).json({ error: "No such route" });
  res.json(inVersion(res.locals.version, timetable));
});

app.listen(process.env.PORT, () => console.log("The timetables are ready"));
