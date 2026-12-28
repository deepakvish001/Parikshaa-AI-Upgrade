import { randomBytes } from "node:crypto";
import { Router } from "express";
import { checkPassword } from "./passwords.js";
import { allPeople, findPerson } from "./people.js";

// Who is logged in: the id from the cookie → the person's id.
const sessions = new Map();

/** Promises the person who sent this request, as the list has them now. null: no login, or they have left. */
export async function whoIs(req) {
  const person = await findPerson(sessions.get(req.cookies.sid));
  return person && person.state !== "left" ? person : null;
}

export const login = Router();

login.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const right = await checkPassword(flat, password);
  const person = (await allPeople()).find((one) => one.flat === flat && one.state !== "left");
  if (!right || !person) return res.status(401).json({ error: "Wrong flat or password" });
  const id = randomBytes(32).toString("base64url");
  sessions.set(id, person.id);
  res.cookie("sid", id, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  res.sendStatus(204);
});
