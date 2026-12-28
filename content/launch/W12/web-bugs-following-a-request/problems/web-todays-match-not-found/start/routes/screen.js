import { Router } from "express";
import { today } from "../clock.js";
import { matchAfter, matchOn } from "../data/matches.js";

export const screen = Router();

screen.get("/today", async (req, res) => {
  const match = await matchOn(today());
  if (!match) {
    return res.status(404).json({ error: "No match today" });
  }
  res.json(match);
});

screen.get("/next", async (req, res) => {
  const match = await matchAfter(today());
  if (!match) {
    return res.status(404).json({ error: "No more matches this season" });
  }
  res.json(match);
});
