import express from "express";
import { MongoClient } from "mongodb";
import { removePaidBefore, removeSlip } from "./slips.js";

const client = new MongoClient(process.env.MONGO_URL);
const slips = client.db().collection("slips");

const app = express();

app.get("/slips", async (req, res) => {
  res.json(await slips.find().toArray());
});

app.delete("/slips/:id", async (req, res) => {
  const removed = await removeSlip(slips, req.params.id);
  if (!removed) return res.status(404).json({ error: "No such slip" });
  res.status(204).end();
});

app.delete("/slips", async (req, res) => {
  const deleted = await removePaidBefore(slips, req.query.paidBefore);
  if (deleted === null) return res.status(400).json({ error: "Paid before which day?" });
  res.json({ deleted });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT, () => console.log("The shop is open"));
