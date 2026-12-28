import { Router } from "express";
import { db, findById } from "../data/db.js";
import { marksOfStudent } from "../data/marks.js";

export const students = Router();

students.get("/", async (req, res) => {
  const list = await db.collection("students").find().sort({ roll: 1 }).toArray();
  res.json(list.map(({ _id, roll, name }) => ({ id: _id, roll, name })));
});

students.get("/:id", async (req, res) => {
  const student = await findById("students", req.params.id);
  if (!student) return res.status(404).json({ error: "No such student" });
  const { roll, name } = student;
  res.json({ roll, name, marks: await marksOfStudent(req.params.id) });
});
