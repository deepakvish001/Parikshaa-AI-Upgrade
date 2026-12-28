import { findPerson } from "./records.js";
import { sessions } from "./sessions.js";

let person;

/** Runs before every page under /my. */
export async function needPerson(req, res, next) {
  const { sid } = req.cookies;
  const personId = sessions.get(sid);
  if (personId) person = await findPerson(personId);
  if (!person) {
    sessions.delete(sid);
    return res.status(401).json({ error: "Please log in" });
  }
  req.person = person;
  next();
}
