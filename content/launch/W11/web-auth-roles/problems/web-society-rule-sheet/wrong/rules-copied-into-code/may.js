// The rule sheet: an action → "public", or a list of roles.
const rules = {
  "hall:see": "public",
  "hall:book": ["resident", "treasurer", "secretary"],
  "dues:see": ["treasurer", "secretary"],
  "pump:switch": ["watchman"],
};

/** May this person do this action? Only a rule on the sheet can say yes. */
export function may(person, action) {
  const rule = Object.hasOwn(rules, action) ? rules[action] : null;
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
