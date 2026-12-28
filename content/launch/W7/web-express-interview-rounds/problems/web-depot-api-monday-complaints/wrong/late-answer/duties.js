import express from "express";
import * as store from "./store.js";

export const duties = express.Router();

const SHIFTS = ["morning", "evening"];
const everything = { shift: "all", bus: "all" };

const isText = (value) => typeof value === "string" && value.trim() !== "";

duties.get("/", async (req, res) => {
  const wanted = { ...everything, ...req.query };
  const all = await store.allDuties();
  res.json(
    all.filter(
      (duty) =>
        (wanted.shift === "all" || duty.shift === wanted.shift) &&
        (wanted.bus === "all" || duty.bus === wanted.bus),
    ),
  );
});

duties.post("/", async (req, res) => {
  const { bus: no, driver, shift } = req.body ?? {};
  if (!isText(no) || !isText(driver) || !SHIFTS.includes(shift)) {
    return res.status(400).json({ error: "A duty needs a bus, a driver and a shift" });
  }

  const bus = await store.findBus(no);
  if (!bus) {
    return res.status(404).json({ error: "No such bus" });
  }
  if (bus.state === "workshop") {
    res.status(409).json({ error: "The bus is in the workshop" });
  }

  const duty = await store.addDuty({ bus: no, driver, shift });
  if (res.headersSent) return;
  res.status(201).location(`/duties/${duty.id}`).json(duty);
});

duties.delete("/:id", async (req, res) => {
  const removed = await store.removeDuty(Number(req.params.id));
  if (!removed) return res.status(404).json({ error: "No such duty" });
  res.status(204).end();
});
