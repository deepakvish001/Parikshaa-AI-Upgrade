import express from "express";
import { firstStalls } from "./stalls.js";

const app = express();
app.use(express.json());

const stalls = new Map(firstStalls.map((stall) => [stall.plate, stall]));
const noStall = { error: "No stall with this plate" };

app.get("/stalls", (req, res) => {
  res.json([...stalls.values()]);
});

app.get("/stalls/:plate", (req, res) => {
  const stall = stalls.get(req.params.plate);
  if (stall === undefined) return res.status(404).json(noStall);
  res.json(stall);
});

app.put("/stalls/:plate", (req, res) => {
  const { plate } = req.params;
  const { owner, food, phone = null, tables = 0 } = req.body;
  const isNew = !stalls.has(plate);
  const stall = { plate, owner, food, phone, tables };
  stalls.set(plate, stall);
  res.status(isNew ? 201 : 200).json(stall);
});

app.delete("/stalls/:plate", (req, res) => {
  if (!stalls.delete(req.params.plate)) return res.status(404).json(noStall);
  res.json({ message: "Stall removed" });
});

app.listen(process.env.PORT, () => console.log("The stall list is open"));
