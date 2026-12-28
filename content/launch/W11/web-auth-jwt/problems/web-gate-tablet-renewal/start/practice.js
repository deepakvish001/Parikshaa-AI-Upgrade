import { existsSync, readFileSync } from "node:fs";
import { Router } from "express";
import { forward } from "./clock.js";

// For trying things out: moving the time, and a look into the store. A real server never has it.
export const practice = Router();

practice.post("/clock", (req, res) => {
  forward(req.body);
  res.sendStatus(204);
});

// Is the long token in this request's cookie, or its last piece, written in the store?
practice.get("/store", (req, res) => {
  const text = existsSync("store.json") ? readFileSync("store.json", "utf8") : "[]";
  const long = req.cookies.renewal ?? "";
  res.json({ empty: JSON.parse(text).length === 0, holdsIt: long !== "" && text.includes(long.slice(-20)) });
});

// In how many of 100 places do two texts hold the same letter?
practice.post("/compare", (req, res) => {
  const { one, other } = req.body;
  const same = [...one].filter((letter, place) => letter === other[place]).length;
  res.json({ alike: Math.round((100 * same) / one.length) });
});
