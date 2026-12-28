import cookieParser from "cookie-parser";
import { Router } from "express";

export const dayPass = Router();
dayPass.use(cookieParser());

dayPass.post("/day-pass", (req, res) => {
  const { phone } = req.body ?? {};
  // The check of the number, the pass and its cookie are yours.
  res.status(201).json({ ridesLeft: 4, phoneEnds: String(phone).slice(-4) });
});

dayPass.get("/day-pass", (req, res) => {
  res.status(401).json({ error: "No day pass" });
});

dayPass.post("/day-pass/rides", (req, res) => {
  res.status(401).json({ error: "No day pass" });
});
