import express from "express";
import * as store from "./store.js";

export const buses = express.Router();

buses.get("/", async (req, res) => {
  res.json(await store.allBuses());
});

buses.get("/:no", async (req, res) => {
  const bus = await store.findBus(req.params.no);
  if (!bus) return res.status(404).json({ error: "No such bus" });
  res.json(bus);
});

// The kilometre reading, typed in at the fuel pump
buses.post("/:no/reading", async (req, res) => {
  const km = req.body?.km;
  if (!Number.isInteger(km) || km < 0) {
    return res.status(400).json({ error: "km must be a whole number" });
  }
  const bus = await store.findBus(req.params.no);
  if (!bus) return res.status(404).json({ error: "No such bus" });

  store.saveReading(bus.no, km);
  res.json({ ...bus, km });
});
