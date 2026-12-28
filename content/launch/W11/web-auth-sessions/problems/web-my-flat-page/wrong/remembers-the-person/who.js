import { findPerson } from "./records.js";
import { sessions } from "./sessions.js";

// The records are slow, so each person is read once and remembered with their login.
const known = new Map();

/** Runs before every page under /my. */
export async function needPerson(req, res, next) {
  const { sid } = req.cookies;
  const personId = sessions.get(sid);
  if (personId && !known.has(sid)) known.set(sid, await findPerson(personId));
  const person = personId ? known.get(sid) : null;
  if (!person) {
    sessions.delete(sid);
    return res.status(401).json({ error: "Please log in" });
  }
  req.person = person;
  next();
}
