import { Router } from "express";
import jwt from "jsonwebtoken";
import { forward } from "./clock.js";

// For trying things out: the clock, a look into a pass, and passes from other hands. A real server never has it.
export const practice = Router();

practice.post("/clock", (req, res) => {
  forward(req.body);
  res.sendStatus(204);
});

// What anybody can read in a pass.
practice.post("/look", (req, res) => {
  res.json({ payload: jwt.decode(req.body.pass) });
});

// A pass with exactly these claims, signed by the office or by a stranger with another secret.
practice.post("/pass", (req, res) => {
  const { claims, by } = req.body;
  const secret = by === "office" ? process.env.PASS_SECRET : "a secret that a stranger made up";
  res.json({ pass: jwt.sign(claims, secret, { noTimestamp: true }) });
});
