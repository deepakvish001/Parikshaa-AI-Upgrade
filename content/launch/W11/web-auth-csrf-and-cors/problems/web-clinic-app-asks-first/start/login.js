// Lets a request go on only with "Authorization: Bearer <token>" of a person at the desk.
export function loggedIn(req, res, next) {
  if (req.get("Authorization") !== `Bearer ${process.env.DESK_TOKEN}`) return res.status(401).json({ error: "Please log in" });
  next();
}
