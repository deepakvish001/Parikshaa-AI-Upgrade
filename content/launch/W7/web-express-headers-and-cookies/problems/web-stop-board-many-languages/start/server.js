import express from "express";
import { findBoard } from "./stops.js";

const app = express();

app.get("/stops/:code", (req, res) => {
  const board = findBoard(req.params.code);
  if (board === undefined) return res.status(404).json({ error: "No such stop" });

  // English for everyone, so far. And which screen is asking?
  res.json({ stop: req.params.code, ...board.en });
});

app.listen(process.env.PORT, () => console.log("The boards are on"));
