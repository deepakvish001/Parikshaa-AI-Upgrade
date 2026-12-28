import express from "express";
import { findBoard } from "./stops.js";

const app = express();

app.get("/stops/:code", (req, res) => {
  const screen = req.get("X-Screen");
  if (!screen) return res.status(400).json({ error: "Which screen is asking? Send X-Screen" });
  res.set("X-Served-To", screen);

  const board = findBoard(req.params.code);
  if (board === undefined) return res.status(404).json({ error: "No such stop" });

  // English stands first: it is the choice when the caller names no language at all.
  const language = req.acceptsLanguages("en", "hi", "mr") || "en";
  res.set("Content-Language", language);
  res.json({ stop: req.params.code, ...board[language] });
});

app.listen(process.env.PORT, () => console.log("The boards are on"));
