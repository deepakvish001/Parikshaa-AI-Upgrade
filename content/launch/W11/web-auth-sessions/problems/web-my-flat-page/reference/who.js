import { findPerson } from "./records.js";
import { sessions } from "./sessions.js";

/** Runs before every page under /my. */
export async function needPerson(req, res, next) {
  const { sid } = req.cookies;
  const personId = sessions.get(sid);
  const person = personId ? await findPerson(personId) : null;
  if (!person) {
    // Somebody who left the society: their login is of no use any more.
    sessions.delete(sid);
    return res.status(401).json({ error: "Please log in" });
  }
  req.person = person;
  next();
}
