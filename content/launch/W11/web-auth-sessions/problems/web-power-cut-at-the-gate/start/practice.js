import { Router } from "express";
import { readRows } from "./records.js";
import { find } from "./sessions.js";

// For trying things out: what somebody gets who has copied sessions.json. A real server never has it.
export const practice = Router();

practice.get("/copied-file", (req, res) => {
  const rows = readRows();
  // The thief takes every text in the file and sends it as the id.
  const texts = JSON.stringify(rows).match(/[\w-]{8,}/g) ?? [];
  const opened = texts.filter((text) => find(text)).length;
  res.json({ rows: rows.length, fields: [...new Set(rows.flatMap(Object.keys))].sort(), opened });
});

// In how many of 100 places do two texts hold the same letter?
practice.post("/compare", (req, res) => {
  const { one, other } = req.body;
  const same = [...one].filter((letter, place) => letter === other[place]).length;
  res.json({ alike: Math.round((100 * same) / one.length) });
});
