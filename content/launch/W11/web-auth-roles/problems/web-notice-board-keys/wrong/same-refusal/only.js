/** Stands before a route: only("secretary", "treasurer"). */
export function only(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.person?.role)) return res.status(403).json({ error: "This is not allowed" });
    next();
  };
}
