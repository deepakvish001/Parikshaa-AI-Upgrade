import express from "express";
import { meter } from "./db.js";
import { addRemark, board, remarksBefore } from "./remarks.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

app.get("/jobs", async (req, res) => res.json(await board()));

app.get("/jobs/:no/remarks", async (req, res) => {
  const before = Number(req.query.before ?? Infinity);
  res.json(await remarksBefore(req.params.no, before));
});

app.post("/jobs/:no/remarks", async (req, res) => {
  const remark = await addRemark(req.params.no, req.body);
  if (remark) res.status(201).json(remark);
  else res.status(404).json({ error: "No such job" });
});

app.listen(process.env.PORT, () => console.log("The board is on the wall"));
