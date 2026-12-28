import express from "express";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";
import { prepare } from "./indexes.js";
import { nextJobs } from "./queue.js";

await fill(db);
await prepare(db);

const app = express();

app.get("/next", async (req, res) => {
  startMeter();
  res.json(await nextJobs(String(req.query.bench), Number(req.query.minutes)));
});
app.get("/meter", async (req, res) => {
  const [query] = (await readMeter()).queries;
  if (!query) return res.json({ keys: 0, looked: 0, given: 0, sortInMemory: false });
  const { keys, looked, given, stages } = query;
  res.json({ keys, looked, given, sortInMemory: stages.includes("SORT") });
});
app.get("/indexes", async (req, res) => {
  const all = await db.collection("jobs").listIndexes().toArray();
  res.json(all.filter(({ name }) => name !== "_id_").map(({ name, key }) => ({ name, key })));
});

app.listen(process.env.PORT, () => console.log("The benches are lit"));
