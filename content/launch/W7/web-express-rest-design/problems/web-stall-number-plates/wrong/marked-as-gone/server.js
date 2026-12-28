import express from "express";
import { firstStalls } from "./stalls.js";

const app = express();
app.use(express.json());

const stalls = new Map(firstStalls.map((stall) => [stall.plate, stall]));
const gone = new Set();
const noStall = { error: "No stall with this plate" };

app.get("/stalls", (req, res) => {
  res.json([...stalls.values()].filter((stall) => !gone.has(stall.plate)));
});

app.get("/stalls/:plate", (req, res) => {
  const stall = stalls.get(req.params.plate);
  if (stall === undefined || gone.has(stall.plate)) return res.status(404).json(noStall);
  res.json(stall);
});

app.put("/stalls/:plate", (req, res) => {
  const { plate } = req.params;
  const { owner, food, phone = null, tables = 0 } = req.body;
  const isNew = !stalls.has(plate);
  const stall = { plate, owner, food, phone, tables };
  stalls.set(plate, stall);
  gone.delete(plate);
  res.status(isNew ? 201 : 200).json(stall);
});

app.delete("/stalls/:plate", (req, res) => {
  const { plate } = req.params;
  if (!stalls.has(plate) || gone.has(plate)) return res.status(404).json(noStall);
  gone.add(plate);
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The stall list is open"));
