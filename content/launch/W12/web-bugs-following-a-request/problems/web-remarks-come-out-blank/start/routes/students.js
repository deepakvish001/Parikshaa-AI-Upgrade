import { Router } from "express";
import { students as list } from "../data/diary.js";

export const students = Router();

students.get("/", (req, res) => {
  res.json(list);
});
