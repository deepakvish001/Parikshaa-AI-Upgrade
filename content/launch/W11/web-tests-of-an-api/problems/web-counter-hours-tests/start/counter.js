import express from "express";
import { printerIsDone } from "./machine.js";

const INDIA = 5.5 * 60 * 60 * 1000;

function isOpen() {
  // Shifted by 5:30 hours, the UTC parts of the date are those of India.
  const india = new Date(Date.now() + INDIA);
  const hour = india.getUTCHours();
  const sunday = india.getUTCDay() === 0;
  return !sunday && hour >= 10 && hour < 18;
}

export function createApp() {
  let last = 0;
  let board = [];

  async function putOnBoard(row) {
    await printerIsDone();
    board = [...board, row];
  }

  const app = express();
  app.use(express.json());

  app.get("/counter", (req, res) => {
    res.json({ open: isOpen() });
  });

  app.post("/tokens", (req, res) => {
    if (!isOpen()) return res.status(409).json({ error: "the counter is closed" });
    last += 1;
    putOnBoard({ token: last, name: req.body.name });
    res.status(201).json({ token: last });
  });

  app.get("/board", (req, res) => {
    res.json(board);
  });

  return app;
}
