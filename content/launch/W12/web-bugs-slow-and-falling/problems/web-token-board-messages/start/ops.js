import { Router } from "express";
import { activity, bus } from "./day.js";
import { taken } from "./sms.js";

// Figures for the person who looks after the computer.
export const ops = Router();

ops.get("/", (req, res) => {
  const listeners = bus.eventNames().reduce((sum, name) => sum + bus.listenerCount(name), 0);
  res.json({ listeners, activity: activity.length });
});

ops.get("/messages", (req, res) => {
  const { to } = req.query;
  res.json(to ? taken.filter((message) => message.to === to) : taken);
});
