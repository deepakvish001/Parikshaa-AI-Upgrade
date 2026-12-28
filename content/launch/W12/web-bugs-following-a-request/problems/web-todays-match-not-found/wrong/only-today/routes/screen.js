import { Router } from "express";
import { today } from "../clock.js";
import { matchAfter } from "../data/matches.js";

export const screen = Router();

screen.get("/next", async (req, res) => {
  const match = await matchAfter(today());
  if (!match) {
    return res.status(404).json({ error: "No more matches this season" });
  }
  res.json(match);
});
