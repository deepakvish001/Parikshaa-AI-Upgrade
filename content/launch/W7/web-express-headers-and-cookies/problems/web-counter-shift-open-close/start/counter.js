import { Router } from "express";
import { endShift, findShift, startShift } from "./shifts.js";

// server.js puts this router at /counter. JSON bodies and cookies are read already.
export const counter = Router();

counter.post("/open", (req, res) => {
  const { pin, clerk } = req.body ?? {};
  if (pin !== process.env.COUNTER_PIN) return res.status(401).json({ error: "Wrong pin" });
  // The clerk's name, the shift and the two cookies are yours.
  res.status(201).json({ clerk });
});

counter.get("/shift", (req, res) => {
  res.status(401).json({ error: "No open shift" });
});

counter.post("/close", (req, res) => {
  res.status(204).end();
});
