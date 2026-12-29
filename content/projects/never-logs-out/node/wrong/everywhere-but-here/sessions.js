// Who is logged in, and for how long. server.js calls this for every request.
import { randomBytes } from "node:crypto";

const IDLE = 30 * 60_000;
const LONGEST = 4 * 60 * 60_000;

export class Sessions {
  constructor({ members, mail, now }) {
    this.members = members; // has(email), check(email, password), setPassword(email, password)
    this.mail = mail; // send(email, text)
    this.now = now; // now() is the time in milliseconds
    // The only list there is: a session that is not in it has ended.
    this.sessions = new Map(); // token -> { token, email, device, began, seen }
  }

  // POST /login
  login({ email, password, device }) {
    // One answer for both mistakes. Two would tell anybody who has a card of this library.
    if (!this.members.check(email, password)) return { error: "wrong_login" };
    const token = randomBytes(24).toString("base64url");
    this.sessions.set(token, { token, email, device, began: this.now(), seen: this.now() });
    return { token };
  }

  over({ began, seen }) {
    return this.now() - seen >= IDLE || this.now() - began >= LONGEST;
  }

  // The session behind a token, or undefined. The server asks this before every page that needs a login.
  find(token) {
    const session = this.sessions.get(token);
    if (session === undefined || this.over(session)) return undefined;
    session.seen = this.now();
    return session;
  }

  // The member's live sessions, oldest first.
  of(email) {
    return [...this.sessions.values()].filter((s) => s.email === email && !this.over(s));
  }

  // Ends these sessions. Says how many.
  end(sessions) {
    for (const { token } of sessions) this.sessions.delete(token);
    return { ended: sessions.length };
  }

  // GET /devices
  devices({ email }) {
    return { devices: this.of(email).map((s) => s.device) };
  }

  // POST /logout
  logout(session) {
    this.end([session]);
    return {};
  }

  // POST /logout-everywhere
  logoutEverywhere({ token, email }) {
    return this.end(this.of(email).filter((s) => s.token !== token));
  }

  // POST /password
  changePassword({ token, email }, { old, new: password }) {
    if (!this.members.check(email, old)) return { error: "wrong_password" };
    this.members.setPassword(email, password);
    // Whoever came in with the old password goes. The one who just changed it stays.
    return this.end(this.of(email).filter((s) => s.token !== token));
  }

  // POST /forgot
  forgot(email) {
    if (this.members.has(email)) this.mail.send(email, "here is your link for a new password");
    return {};
  }
}
