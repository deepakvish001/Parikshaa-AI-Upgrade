import express from "express";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";
import { prepare } from "./indexes.js";
import { ownerPage } from "./page.js";

const app = express();
app.use(express.json());

app.get("/owner", async (req, res) => {
  startMeter();
  res.json(await ownerPage(req.query.day));
});
app.get("/meter", async (req, res) => res.json(await readMeter()));
app.get("/indexes", async (req, res) => {
  const list = [];
  for (const name of ["jobs", "calls", "customers", "technicians"]) {
    for (const { key } of await db.collection(name).listIndexes().toArray()) if (!("_id" in key && Object.keys(key).length === 1)) list.push({ in: name, key });
  }
  res.json({ count: list.length, list });
});

// The counter: a job is paid, a customer is phoned.
app.post("/paid", async (req, res) => {
  const { job, price, paidOn } = req.body;
  await db.collection("jobs").updateOne({ _id: job }, { $set: { status: "done", price, paidOn: new Date(paidOn) } });
  res.sendStatus(204);
});
app.post("/calls", async (req, res) => {
  await db.collection("calls").insertOne({ job: req.body.job });
  res.sendStatus(201);
});

await fill(db);
await prepare();
app.listen(process.env.PORT, () => console.log("The owner may come"));
