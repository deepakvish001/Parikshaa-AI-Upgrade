import { Router } from "express";
import { today } from "../clock.js";
import { allMatches, matchByNumber, matchOn } from "../data/matches.js";

export const matches = Router();

matches.get("/", async (req, res) => {
  res.json(await allMatches());
});

matches.get("/today", async (req, res) => {
  const match = await matchOn(today());
  if (!match) {
    return res.status(404).json({ error: "No match today" });
  }
  res.json(match);
});

matches.get("/:id", async (req, res) => {
  const match = await matchByNumber(Number(req.params.id));
  if (!match) {
    return res.status(404).json({ error: "No match with this number" });
  }
  res.json(match);
});
