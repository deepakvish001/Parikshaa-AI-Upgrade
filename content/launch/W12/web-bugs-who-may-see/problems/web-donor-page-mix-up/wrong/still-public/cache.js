const MOST = 200;
const kept = new Map();
let turn = 0;

/** Keeps good answers, so that the old ledger is not read again for the same question. */
export function keep(req, res, next) {
  const personal = req.path.startsWith("/me/");
  if (req.method !== "GET" || (personal && req.person === undefined)) return next();
  res.set("Cache-Control", "public, no-cache");
  const key = personal ? `${req.person.id} ${req.originalUrl}` : req.originalUrl;
  if (kept.has(key)) return res.json(kept.get(key));

  const began = turn;
  const send = res.json.bind(res);
  res.json = (body) => {
    // An answer that was begun before the ledger changed is sent, but not kept.
    if (res.statusCode === 200 && began === turn) {
      if (kept.size >= MOST) kept.clear();
      kept.set(key, body);
    }
    return send(body);
  };
  next();
}

/** After every change of the ledger. */
export function forget() {
  turn += 1;
  kept.clear();
}
