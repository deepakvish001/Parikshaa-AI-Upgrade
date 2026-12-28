import { Router } from "express";
import { board, bus } from "../day.js";
import { tellWhenReady } from "../messages.js";

export const tokens = Router();
let last = 0;

const shown = ({ no, name, plates, state }) => ({ no, name, plates, state });

tokens.param("no", (req, res, next, no) => {
  req.token = board.get(Number(no));
  if (!req.token) return res.status(404).json({ error: "No such token on the board" });
  next();
});

tokens.get("/", (req, res) => {
  res.json([...board.values()].map(shown));
});

tokens.post("/", (req, res) => {
  const { name, phone, plates } = req.body ?? {};
  if (typeof name !== "string" || name.trim() === "") return res.status(400).json({ error: "Write the devotee's name" });
  if (!/^\d{10}$/.test(phone)) return res.status(400).json({ error: "A phone number has 10 digits" });
  if (!Number.isInteger(plates) || plates < 1 || plates > 20) return res.status(400).json({ error: "1 to 20 plates on a token" });

  last += 1;
  const token = { no: last, name: name.trim(), phone: String(phone), plates, state: "cooking" };
  board.set(token.no, token);
  tellWhenReady(token.no);
  bus.emit("given", token);
  res.status(201).json(shown(token));
});

tokens.post("/:no/ready", (req, res) => {
  if (req.token.state === "cooking") {
    req.token.state = "ready";
    bus.emit("ready", req.token);
  }
  res.json(shown(req.token));
});

tokens.post("/:no/collected", (req, res) => {
  if (req.token.state !== "ready") return res.status(409).json({ error: "This token is not ready yet" });
  board.delete(req.token.no);
  bus.emit("collected", req.token);
  res.status(204).end();
});
