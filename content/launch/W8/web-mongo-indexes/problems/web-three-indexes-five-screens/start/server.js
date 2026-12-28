import express from "express";
import { fill } from "./data.js";
import { db, readMeter, startMeter } from "./db.js";
import { prepare } from "./indexes.js";
import { book, dear, month, numbers, queue } from "./screens.js";

const app = express();
app.use(express.json());

app.get("/meter", async (req, res) => {
  const { looked, queries } = await readMeter();
  res.json({
    looked,
    keys: queries.reduce((sum, query) => sum + query.keys, 0),
    sortedInMemory: queries.some((query) => query.stages.includes("SORT")),
    queries,
  });
});
app.get("/indexes", async (req, res) => {
  const keys = (await db.collection("jobs").indexes()).filter(({ name }) => name !== "_id_").map(({ key }) => key);
  res.json({ count: keys.length, keys });
});
app.use((req, res, next) => {
  startMeter();
  next();
});

// from=2026-01 is the first moment of January by the shop's clock.
const startOf = (month) => new Date(`${month}-01T00:00:00+05:30`);

app.get("/queue", async (req, res) => res.json(await queue(req.query.branch)));
app.get("/numbers", async (req, res) => res.json(await numbers(req.query.branch)));
app.get("/book", async (req, res) => res.json(await book(req.query.technician)));
app.get("/month", async (req, res) => res.json(await month(req.query.technician, startOf(req.query.from), startOf(req.query.to))));
app.get("/dear", async (req, res) => res.json(await dear()));
app.post("/jobs", async (req, res) => {
  const { takenOn, promised, ...job } = req.body;
  await db.collection("jobs").insertOne({ ...job, takenOn: new Date(takenOn), promised: new Date(promised) });
  res.status(201).json(req.body);
});

await fill();
await prepare(db);
app.listen(process.env.PORT, () => console.log("Five screens are on"));
