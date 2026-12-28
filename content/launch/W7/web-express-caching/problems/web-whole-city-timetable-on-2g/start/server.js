import express from "express";
import { answers } from "./data.js";
import { look } from "./probe.js";
import { sendSmaller } from "./smaller.js";

const app = express();

for (const [path, answer] of Object.entries(answers)) {
  app.get(path, (req, res) => sendSmaller(req, res, answer));
}

// GET /seen?path=/timetable&accept=gzip : what a phone gets that sends "Accept-Encoding: gzip".
app.get("/seen", async (req, res) => {
  const { path, accept } = req.query;
  if (!Object.hasOwn(answers, path)) return res.status(404).json({ error: "No such address" });
  res.json(await look(path, accept, answers[path].body));
});

app.listen(process.env.PORT, () => console.log("Mysuru timetable is open"));
