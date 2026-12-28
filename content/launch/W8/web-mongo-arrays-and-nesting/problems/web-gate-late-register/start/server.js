import express from "express";
import { MongoClient } from "mongodb";
import { lateIn, oneLess, oneMore } from "./register.js";

const client = new MongoClient(process.env.MONGO_URL);
const days = client.db().collection("days");

const app = express();

app.get("/days/:date", async (req, res) => {
  const day = await days.findOne({ _id: req.params.date });
  if (!day) return res.status(404).json({ error: "No such day" });
  res.json(day.rows);
});

app.get("/days/:date/late/:cls", async (req, res) => {
  const { date, cls } = req.params;
  const late = await lateIn(days, date, cls);
  if (late === null) return res.status(404).json({ error: "No such day" });
  res.json({ cls, late });
});

app.post("/days/:date/late/:cls", async (req, res) => {
  const done = await oneMore(days, req.params.date, req.params.cls);
  if (!done) return res.status(404).json({ error: "No such day" });
  res.status(204).end();
});

app.delete("/days/:date/late/:cls", async (req, res) => {
  const done = await oneLess(days, req.params.date, req.params.cls);
  if (!done) return res.status(404).json({ error: "Nothing to take back" });
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The gate register is open"));
