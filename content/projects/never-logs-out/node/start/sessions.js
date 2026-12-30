// Who is logged in, and for how long. server.js calls this for every request.
import { randomBytes } from "node:crypto";

const IDLE = 30 * 60_000;

export class Sessions {
  constructor({ members, mail, now }) {
    this.members = members; // has(email), check(email, password), setPassword(email, password)
    this.mail = mail; // send(email, text)
    this.now = now; // now() is the time in milliseconds
    this.sessions = new Map(); // token -> { token, email, device }
    this.tokens = new Map(); // email -> the member's tokens, oldest first
    this.seen = new Map(); // email -> the time of the last request
  }

  // POST /login
  login({ email, password, device }) {
    if (!this.members.has(email)) return { error: "no_such_email" };
    if (!this.members.check(email, password)) return { error: "wrong_password" };
    const token = randomBytes(24).toString("base64url");
    this.sessions.set(token, { token, email, device });
    this.tokens.set(email, [...(this.tokens.get(email) ?? []), token]);
    this.seen.set(email, this.now());
    return { token };
  }

  // The session behind a token, or undefined. The server asks this before every page that needs a login.
  find(token) {
    const session = this.sessions.get(token);
    if (session === undefined || this.now() - this.seen.get(session.email) >= IDLE) return undefined;
    this.seen.set(session.email, this.now());
    return session;
  }

  // GET /devices
  devices({ email }) {
    return { devices: this.tokens.get(email).map((token) => this.sessions.get(token).device) };
  }

  // POST /logout
  logout({ token, email }) {
    const tokens = this.tokens.get(email);
    tokens.splice(tokens.indexOf(token), 1);
    return {};
  }

  // POST /logout-everywhere
  logoutEverywhere({ email }) {
    const tokens = this.tokens.get(email);
    let ended = 0;
    for (const token of tokens) {
      this.sessions.delete(token);
      tokens.splice(tokens.indexOf(token), 1);
      ended += 1;
    }
    return { ended };
  }

  // POST /password
  changePassword({ email }, { old, new: password }) {
    if (!this.members.check(email, old)) return { error: "wrong_password" };
    this.members.setPassword(email, password);
    return { ended: 0 };
  }

  // POST /forgot
  forgot(email) {
    if (!this.members.has(email)) return { error: "no_such_email" };
    this.mail.send(email, "here is your link for a new password");
    return {};
  }
}
