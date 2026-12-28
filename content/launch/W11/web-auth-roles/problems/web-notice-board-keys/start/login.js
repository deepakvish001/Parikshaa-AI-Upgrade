import { randomBytes } from "node:crypto";
import { Router } from "express";
import { checkPassword, findPerson } from "./people.js";

// Who is logged in: the id from the cookie → the person's id.
const sessions = new Map();

/** Runs before every route. req.person is the person who is logged in, or null. It stops nobody. */
export function withPerson(req, res, next) {
  req.person = findPerson(sessions.get(req.cookies.sid));
  next();
}

export const login = Router();

login.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const personId = await checkPassword(flat, password);
  if (!personId) return res.status(401).json({ error: "Wrong flat or password" });
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, personId);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  res.sendStatus(204);
});
