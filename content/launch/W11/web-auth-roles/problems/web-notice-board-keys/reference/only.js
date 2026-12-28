/** Stands before a route: only("secretary", "treasurer"). Lets in people who have one of these roles. */
export function only(...roles) {
  return (req, res, next) => {
    if (!req.person) return res.status(401).json({ error: "Please log in" });
    if (!roles.includes(req.person.role)) return res.status(403).json({ error: "Your role may not do this" });
    next();
  };
}
