import { setTimeout as sleep } from "node:timers/promises";
import express from "express";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";
import { closeJob, giveCode, jobOfCode, openJob, openJobs, prepare } from "./desk.js";
import { way } from "./far.js";
import { largestIndex, leftBySweep } from "./look.js";

const app = express();
app.use(express.json());

app.get("/meter", async (req, res) => res.json(await readMeter()));
app.get("/indexes", async (req, res) => res.json(await largestIndex("jobs")));
app.get("/sweep", async (req, res) => res.json({ left: await leftBySweep("codes", Number(req.query.minutes)) }));
app.use((req, res, next) => {
  startMeter();
  next();
});

// What the counters press within a moment goes on together.
let moment = null;
const together = () => (moment ??= sleep(40).then(() => (moment = null)));

app.post("/jobs", async (req, res) => {
  await together();
  const job = await openJob({ ...req.body, takenOn: new Date(req.body.takenOn) });
  if (job) res.status(201).json(job);
  else res.status(409).json({ error: "This gadget is in the shop already" });
});
app.get("/jobs/open", async (req, res) => res.json(await openJobs()));
app.post("/jobs/:no/close", async (req, res) => {
  const job = await closeJob(req.params.no);
  if (job) res.json(job);
  else res.status(404).json({ error: "No such job" });
});

app.post("/codes", async (req, res) => {
  await giveCode(req.body.code, req.body.job);
  res.status(201).json(req.body);
});
app.get("/codes/:code", async (req, res) => {
  const job = await jobOfCode(req.params.code);
  if (job) res.json({ job });
  else res.status(404).json({ error: "This code opens nothing" });
});

await fill();
await prepare();
// Connections for both counters, open before the first customer comes.
way.ms = 15;
await Promise.all(Array.from({ length: 5 }, () => db.command({ ping: 1 })));
app.listen(process.env.PORT, () => console.log("Both counters are open"));
