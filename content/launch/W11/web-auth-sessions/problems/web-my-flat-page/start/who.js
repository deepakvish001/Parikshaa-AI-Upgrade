import { findPerson } from "./records.js";

/** Runs before every page under /my. */
export async function needPerson(req, res, next) {
  // For the demo everybody is the first person in the records.
  req.person = await findPerson("p1");
  next();
}
