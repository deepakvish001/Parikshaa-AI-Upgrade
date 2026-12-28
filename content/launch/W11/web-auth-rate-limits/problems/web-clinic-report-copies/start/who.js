// Who may fetch copies of reports, each with a key of its own.
const CALLERS = new Map([
  ["Key asha-19", "Asha Kulkarni"],
  ["Key bilal-52", "Bilal Ansari"],
  ["Key chitra-08", "Chitra Nair"],
  ["Key records-33", "Records room"],
]);

/** Puts the caller's name into req.caller. Without a known key the request ends here with 401. */
export function who(req, res, next) {
  const caller = CALLERS.get(req.get("authorization"));
  if (caller === undefined) return res.status(401).json({ error: "Who is asking?" });
  req.caller = caller;
  next();
}
