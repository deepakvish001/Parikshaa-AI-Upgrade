import { Router } from "express";
import { billOf, findGuest } from "../guests.js";
import { endSession, guestOnly, startSession } from "../sessions.js";

export const stay = Router();

stay.post("/sign-in", (req, res) => {
  const { room, code } = req.body ?? {};
  const guest = findGuest(room);
  if (!guest || guest.code !== code) return res.status(401).json({ error: "Wrong room or code" });
  startSession(res, guest);
  res.json({ room: guest.room, name: guest.name });
});

stay.post("/sign-out", (req, res) => {
  endSession(req, res);
  res.status(204).end();
});

stay.get("/me", guestOnly, (req, res) => {
  res.json({ room: req.guest.room, name: req.guest.name });
});

stay.get("/bill", guestOnly, (req, res) => {
  res.json(billOf(req.guest));
});
