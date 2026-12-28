/** May this person do this action? */
export function may(person, action) {
  if (action === "hall:book") return ["resident", "secretary"].includes(person?.role);
  if (action === "dues:see") return person?.role === "secretary";
  return true;
}

/** Stands before every route. */
export function guard(action) {
  return (req, res, next) => {
    if (!may(req.person, action)) return res.status(403).json({ error: "You may not do this" });
    next();
  };
}
