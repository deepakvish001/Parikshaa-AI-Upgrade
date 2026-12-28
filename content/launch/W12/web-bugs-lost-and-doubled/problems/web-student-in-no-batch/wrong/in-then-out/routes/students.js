import { Router } from "express";
import { allBatches, batchOf, findBatch, join, leave } from "../data/batches.js";
import { db } from "../data/db.js";
import { printSlip } from "../lib/office.js";

export const students = Router();

students.get("/", async (req, res) => {
  const batches = await allBatches();
  const list = await db.collection("students").find().sort({ name: 1 }).toArray();
  res.json(list.map(({ roll, name }) => ({
    roll,
    name,
    batch: batches.find(({ rolls }) => rolls.includes(roll))?._id ?? null,
  })));
});

students.put("/:roll/batch", async (req, res) => {
  const student = await db.collection("students").findOne({ roll: Number(req.params.roll) });
  if (!student) return res.status(404).json({ error: "No such student" });
  const to = await findBatch(req.body.batch);
  if (!to) return res.status(404).json({ error: "No such batch" });

  const { roll, name } = student;
  const from = await batchOf(roll);
  if (from?._id === to._id) return res.json({ roll, name, batch: to._id });
  const slip = await printSlip();
  if (!(await join(to._id, roll))) {
    return res.status(409).json({ error: `${to.name} is full` });
  }
  if (from) await leave(from._id, roll);
  res.json({ roll, name, batch: to._id, slip });
});
