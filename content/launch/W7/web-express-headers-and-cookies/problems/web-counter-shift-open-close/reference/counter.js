import { Router } from "express";
import { endShift, findShift, startShift } from "./shifts.js";

// server.js puts this router at /counter. JSON bodies and cookies are read already.
export const counter = Router();

const PLACE = { path: "/counter" };
const COOKIE = {
  ...PLACE,
  maxAge: 8 * 60 * 60 * 1000,
  sameSite: "strict",
  // A secure cookie goes over https alone, and while we build there is only http.
  secure: process.env.NODE_ENV === "production",
};

counter.post("/open", (req, res) => {
  const { pin, clerk } = req.body ?? {};
  if (pin !== process.env.COUNTER_PIN) return res.status(401).json({ error: "Wrong pin" });
  if (typeof clerk !== "string" || clerk.trim() === "") return res.status(400).json({ error: "Who opens the shift?" });

  res.cookie("shift", startShift(clerk), { ...COOKIE, httpOnly: true });
  // For the page's own script, to greet the clerk. No rule of ours ever asks it.
  res.cookie("clerkName", clerk, COOKIE);
  res.status(201).json({ clerk });
});

counter.get("/shift", (req, res) => {
  const shift = findShift(req.cookies.shift);
  if (shift === undefined) return res.status(401).json({ error: "No open shift" });
  res.json({ clerk: shift.clerk });
});

counter.post("/close", (req, res) => {
  endShift(req.cookies.shift);
  res.clearCookie("shift", PLACE);
  res.clearCookie("clerkName", PLACE);
  res.status(204).end();
});
