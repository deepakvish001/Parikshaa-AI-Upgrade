import { Router } from "express";
import { forward } from "./clock.js";
import { findSession } from "./session.js";
import { sessions } from "./sessions.js";

// For trying things out: moving the time, and counting sessions. A real server never has it.
export const practice = Router();

practice.post("/clock", (req, res) => {
  const { minutes, times } = req.body;
  if (times === undefined) forward(minutes);
  // With "times" the tablet is in use: the time moves, the guard looks at the list, and so on.
  for (let n = 0; n < times; n += 1) {
    forward(minutes);
    findSession(req.cookies.sid);
  }
  res.sendStatus(204);
});

practice.get("/sessions", (req, res) => {
  res.json({ sessions: sessions.size });
});
