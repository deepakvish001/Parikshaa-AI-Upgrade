import { randomBytes } from "node:crypto";
import { Router } from "express";
import { checkPassword } from "./people.js";
import { sessions } from "./sessions.js";

export const desk = Router();

// The same for giving the cookie and for taking it back.
const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };

desk.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const person = await checkPassword(flat, password);
  if (!person) return res.status(401).json({ error: "Wrong flat or password" });
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, person.flat);
  res.cookie("sid", id, cookie);
  res.json(person);
});

desk.post("/logout", (req, res) => {
  sessions.delete(req.cookies.sid);
  res.set("Set-Cookie", "sid=; Max-Age=0; HttpOnly; Secure; SameSite=Lax");
  res.sendStatus(204);
});
