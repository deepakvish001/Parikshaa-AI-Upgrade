import { Router } from "express";
import { BATCHES, findStudent, moveStudent } from "../data/register.js";
import { forget } from "../lib/lists.js";

export const students = Router();

students.get("/:roll", async (req, res) => {
  const student = await findStudent(Number(req.params.roll));
  if (!student) return res.status(404).json({ error: "No such student" });
  res.json(student);
});

students.put("/:roll/batch", async (req, res) => {
  const student = await findStudent(Number(req.params.roll));
  if (!student) return res.status(404).json({ error: "No such student" });
  const batch = req.body?.batch;
  if (!BATCHES.some(({ id }) => id === batch)) return res.status(400).json({ error: "No such batch" });
  const moved = await moveStudent(student.roll, batch);
  forget(student.batch);
  forget(batch);
  res.json(moved);
});
