import express from "express";
import { MongoClient } from "mongodb";
import { busesByTiming, newLeavingTime } from "./buses.js";

const client = new MongoClient(process.env.MONGO_URL);
const buses = client.db().collection("buses");

const app = express();
app.use(express.json());

const show = (b) => ({ bus: b._id, driver: b.driver, timing: b.timing });

app.get("/buses", async (req, res) => {
  const found = await busesByTiming(buses, req.query.leaves, req.query.reaches);
  res.json(found.map(show));
});

app.put("/buses/:no/leaves", async (req, res) => {
  const known = await newLeavingTime(buses, req.params.no, req.body.leaves);
  if (!known) return res.status(404).json({ error: "No such bus" });
  const bus = await buses.findOne({ _id: req.params.no });
  res.json(bus && show(bus));
});

app.listen(process.env.PORT, () => console.log("The bus timings are ready"));
