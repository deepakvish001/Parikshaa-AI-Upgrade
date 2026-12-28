/** Stands before a route: only("secretary", "treasurer"). */
export function only(...roles) {
  return (req, res, next) => {
    if (!req.person) return res.status(401).json({ error: "Please log in" });
    const fits = roles.some((role) => req.person.role.includes(role));
    if (!fits) return res.status(403).json({ error: "Your role may not do this" });
    next();
  };
}
