import { readFileSync } from "node:fs";

// The rule sheet: an action → "public", or a list of roles.
const rules = JSON.parse(readFileSync("rules.json", "utf8"));

/** May this person do this action? */
export function may(person, action) {
  const rule = rules[action];
  if (rule === undefined) return false;
  if (rule === "public") return true;
  return person !== null && rule.includes(person.role);
}

/** Stands before every route. */
export function guard(action) {
  return (req, res, next) => {
    if (may(req.person, action)) return next();
    if (!req.person) return res.status(401).json({ error: "Please log in" });
    res.status(403).json({ error: "The rule sheet does not allow you this" });
  };
}
