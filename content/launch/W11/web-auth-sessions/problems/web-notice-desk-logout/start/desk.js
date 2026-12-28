import { randomBytes } from "node:crypto";
import { Router } from "express";
import { checkPassword } from "./people.js";
import { sessions } from "./sessions.js";

export const desk = Router();

desk.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const person = await checkPassword(flat, password);
  if (!person) return res.status(401).json({ error: "Wrong flat or password" });
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, person.flat);
  res.cookie("sid", id);
  res.json(person);
});

desk.post("/logout", (req, res) => {
  res.cookie("sid", "");
  res.sendStatus(204);
});
