import { randomUUID } from "node:crypto";

const sessions = new Map(); // session id -> { id, patient }

function begin(req, res, patient) {
  req.session = { id: randomUUID(), patient };
  sessions.set(req.session.id, req.session);
  res.cookie("sid", req.session.id, { httpOnly: true, sameSite: "lax" });
}

// Every visitor has a session, before the login too: req.session is { id, patient }, and patient is null at first.
// It is one object for the whole session: what you write on it is there at the next request.
export function visit(req, res, next) {
  req.session = sessions.get(req.cookies.sid);
  if (!req.session) begin(req, res, null);
  next();
}

// After a login the old session is over, and a new one with a new id begins.
export function logIn(req, res, patient) {
  sessions.delete(req.session.id);
  begin(req, res, patient);
}
