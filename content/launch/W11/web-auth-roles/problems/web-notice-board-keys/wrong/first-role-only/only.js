/** Stands before a route: only("secretary", "treasurer"). */
export function only(role) {
  return (req, res, next) => {
    if (!req.person) return res.status(401).json({ error: "Please log in" });
    if (req.person.role !== role) return res.status(403).json({ error: "Your role may not do this" });
    next();
  };
}
