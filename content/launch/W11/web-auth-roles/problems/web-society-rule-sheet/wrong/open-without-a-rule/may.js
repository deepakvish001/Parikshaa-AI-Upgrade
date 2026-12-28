import { readFileSync } from "node:fs";

// The rule sheet: an action → "public", or a list of roles.
const rules = JSON.parse(readFileSync("rules.json", "utf8"));

/** May this person do this action? */
export function may(person, action) {
  if (!action || !Object.hasOwn(rules, action)) return true;
  const rule = rules[action];
  if (rule === "public") return true;
  return person !== null && Array.isArray(rule) && rule.includes(person.role);
}

/** Stands before every route. */
export function guard(action) {
  return (req, res, next) => {
    if (may(req.person, action)) return next();
    if (!req.person) return res.status(401).json({ error: "Please log in" });
    res.status(403).json({ error: "The rule sheet does not allow you this" });
  };
}
