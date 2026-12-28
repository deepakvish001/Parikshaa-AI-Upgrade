import express from "express";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";
import { prepare } from "./indexes.js";
import { addJob, jobsOf, newestJobs, oneJob } from "./jobs.js";

await fill(db);
await prepare(db);

const app = express();
app.use(express.json());

app.get("/meter", async (req, res) => {
  const [query] = (await readMeter()).queries;
  res.json({ looked: query?.looked ?? 0, given: query?.given ?? 0, index: query?.index ?? null });
});
app.get("/indexes", async (req, res) => {
  const all = await db.collection("jobs").listIndexes().toArray();
  res.json(all.filter(({ name }) => name !== "_id_").map(({ name, key }) => ({ name, key })));
});
app.use((req, res, next) => {
  startMeter();
  next();
});

app.get("/jobs", async (req, res) => res.json(await jobsOf(String(req.query.phone))));
app.get("/jobs/newest", async (req, res) => res.json(await newestJobs()));
app.get("/jobs/:no", async (req, res) => {
  const job = await oneJob(req.params.no);
  if (job === null) return res.status(404).json({ error: "No such job" });
  res.json(job);
});
app.post("/jobs", async (req, res) => {
  await addJob(req.body);
  res.status(201).json(req.body);
});

app.listen(process.env.PORT, () => console.log("The counter is open"));
