import { Router } from "express";
import { today } from "../clock.js";
import { matchAfter, matchOn } from "../data/matches.js";

export const screen = Router();

screen.get("/today", async (req, res) => {
  const match = await matchOn(today());
  res.json(match ?? null);
});

screen.get("/next", async (req, res) => {
  const match = await matchAfter(today());
  res.json(match ?? null);
});
