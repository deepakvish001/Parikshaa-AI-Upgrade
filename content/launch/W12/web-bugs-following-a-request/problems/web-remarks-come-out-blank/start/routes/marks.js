import { Router } from "express";
import { findStudent } from "../data/diary.js";

export const marks = Router();

marks.put("/:roll", (req, res) => {
  const student = findStudent(req.params.roll);
  if (!student) {
    return res.status(404).json({ error: "No student with this roll number" });
  }
  const { marks: given } = req.body ?? {};
  if (!Number.isInteger(given) || given < 0 || given > 25) {
    return res.status(400).json({ error: "Marks are a whole number from 0 to 25" });
  }
  student.marks = given;
  res.json(student);
});
