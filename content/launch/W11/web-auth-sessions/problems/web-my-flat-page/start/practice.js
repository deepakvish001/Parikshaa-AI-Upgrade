import { Router } from "express";
import { changePerson, removePerson } from "./records.js";
import { sessions } from "./sessions.js";

// For trying things out: what the office does, and what the server holds. A real server never has it.
export const practice = Router();
export const door = { opened: 0 };

practice.patch("/people/:id", (req, res) => {
  changePerson(req.params.id, req.body);
  res.sendStatus(204);
});

practice.delete("/people/:id", (req, res) => {
  removePerson(req.params.id);
  res.sendStatus(204);
});

practice.get("/counts", (req, res) => {
  res.json({ sessions: sessions.size, doorOpened: door.opened });
});
