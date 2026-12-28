// The clinic's branches, each with a key of its own.
const BRANCHES = new Map([
  ["Key station-road", "Station Road"],
  ["Key old-market", "Old Market"],
]);

/** Puts the branch into req.branch. Without a known key the request ends here with 401. */
export function who(req, res, next) {
  const branch = BRANCHES.get(req.get("authorization"));
  if (branch === undefined) return res.status(401).json({ error: "Which branch are you?" });
  req.branch = branch;
  next();
}
