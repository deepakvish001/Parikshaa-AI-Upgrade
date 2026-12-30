# Who is logged in, and for how long. server.py calls this for every request, one at a time.
import secrets

IDLE = 30 * 60_000
LONGEST = 4 * 60 * 60_000


class Sessions:
    def __init__(self, members, mail, now):
        self.members = members  # has(email), check(email, password), set_password(email, password)
        self.mail = mail  # send(email, text)
        self.now = now  # now() is the time in milliseconds
        # The only list there is: a session that is not in it has ended.
        self.sessions = {}  # token -> {"token", "email", "device", "began", "seen"}

    # POST /login
    def login(self, email, password, device):
        # One answer for both mistakes. Two would tell anybody who has a card of this library.
        if not self.members.check(email, password):
            return {"error": "wrong_login"}
        token = secrets.token_urlsafe(24)
        self.sessions[token] = {"token": token, "email": email, "device": device, "began": self.now(), "seen": self.now()}
        return {"token": token}

    def over(self, session):
        return self.now() - session["seen"] >= IDLE or self.now() - session["began"] >= LONGEST

    # The session behind a token, or None. The server asks this before every page that needs a login.
    def find(self, token):
        session = self.sessions.get(token)
        if session is None or self.over(session):
            return None
        for other in self.of(session["email"]):
            other["seen"] = self.now()
        return session

    # The member's live sessions, oldest first.
    def of(self, email):
        return [s for s in self.sessions.values() if s["email"] == email and not self.over(s)]

    # Ends these sessions. Says how many.
    def end(self, sessions):
        for session in sessions:
            del self.sessions[session["token"]]
        return {"ended": len(sessions)}

    # GET /devices
    def devices(self, session):
        return {"devices": [s["device"] for s in self.of(session["email"])]}

    # POST /logout
    def logout(self, session):
        self.end([session])
        return {}

    # POST /logout-everywhere
    def logout_everywhere(self, session):
        return self.end(self.of(session["email"]))

    # POST /password
    def change_password(self, session, old, new):
        if not self.members.check(session["email"], old):
            return {"error": "wrong_password"}
        self.members.set_password(session["email"], new)
        # Whoever came in with the old password goes. The one who just changed it stays.
        return self.end([s for s in self.of(session["email"]) if s["token"] != session["token"]])

    # POST /forgot
    def forgot(self, email):
        if self.members.has(email):
            self.mail.send(email, "here is your link for a new password")
        return {}
