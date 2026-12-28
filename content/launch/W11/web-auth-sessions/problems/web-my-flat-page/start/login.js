import { randomBytes } from "node:crypto";
import { Router } from "express";
import { checkPassword } from "./records.js";
import { sessions } from "./sessions.js";

export const login = Router();
const cookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" };

login.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const personId = await checkPassword(flat, password);
  if (!personId) return res.status(401).json({ error: "Wrong flat or password" });
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, personId);
  res.cookie("sid", id, cookie);
  res.sendStatus(204);
});

login.post("/logout", (req, res) => {
  sessions.delete(req.cookies.sid);
  res.clearCookie("sid", cookie);
  res.sendStatus(204);
});
