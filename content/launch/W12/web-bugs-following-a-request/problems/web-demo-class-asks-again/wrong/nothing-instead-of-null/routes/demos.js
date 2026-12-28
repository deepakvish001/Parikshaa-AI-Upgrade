import { Router } from "express";
import { db } from "../data/db.js";
import { settings } from "../lib/settings.js";

export const demos = Router();

async function placesLeft(demo) {
  const taken = await db.collection("requests").countDocuments({ demo: demo._id });
  return Math.max(0, settings.places - taken) || 0;
}

demos.param("id", async (req, res, next, id) => {
  req.demo = await db.collection("demos").findOne({ _id: id });
  if (!req.demo) return res.status(404).json({ error: "No such demo class" });
  next();
});

demos.get("/", async (req, res) => {
  const list = await db.collection("demos").find().sort({ day: 1, hour: 1 }).toArray();
  res.json(await Promise.all(list.map(async ({ _id, ...demo }) => ({
    id: _id,
    ...demo,
    left: await placesLeft({ _id }),
  }))));
});

demos.get("/:id/requests", async (req, res) => {
  const list = await db.collection("requests").find({ demo: req.demo._id }).sort({ _id: 1 }).toArray();
  res.json(list.map(({ student, phone }) => ({ student, phone })));
});

demos.post("/:id/requests", async (req, res) => {
  const { student, phone } = req.body ?? {};
  if (!student?.trim() || !phone?.trim()) {
    return res.status(400).json({ error: "Name and phone are needed" });
  }
  if (await placesLeft(req.demo) === 0) {
    return res.status(409).json({ error: "This demo class is full" });
  }
  const request = { student: student.trim(), phone: phone.trim() };
  await db.collection("requests").insertOne({ demo: req.demo._id, ...request });
  const { subject, day, hour } = req.demo;
  res.status(201).json({ ...request, subject, day, hour, call: settings.phone });
});
