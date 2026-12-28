import express from "express";
import { getTimetable } from "./timetables.js";

const app = express();

app.get("/timetables/:route", (req, res) => {
  const timetable = getTimetable(req.params.route);
  if (timetable === undefined) return res.status(404).json({ error: "No such route" });
  res.json(timetable);
});

app.listen(process.env.PORT, () => console.log("The timetables are ready"));
