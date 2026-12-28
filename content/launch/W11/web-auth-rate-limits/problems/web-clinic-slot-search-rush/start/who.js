// The clinic's partners, each with a key of its own.
const PARTNERS = new Map([
  ["Key shanti-41", "Shanti Medical Store"],
  ["Key jeevan-77", "Jeevan Path Lab"],
  ["Key tablet-02", "Reception tablet"],
]);

/** Puts the partner's name into req.caller. Without a known key the request ends here with 401. */
export function who(req, res, next) {
  const caller = PARTNERS.get(req.get("authorization"));
  if (caller === undefined) return res.status(401).json({ error: "Which partner are you?" });
  req.caller = caller;
  next();
}
