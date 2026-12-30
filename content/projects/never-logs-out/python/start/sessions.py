# Who is logged in, and for how long. server.py calls this for every request, one at a time.
import secrets

IDLE = 30 * 60_000


class Sessions:
    def __init__(self, members, mail, now):
        self.members = members  # has(email), check(email, password), set_password(email, password)
        self.mail = mail  # send(email, text)
        self.now = now  # now() is the time in milliseconds
        self.sessions = {}  # token -> {"token", "email", "device"}
        self.tokens = {}  # email -> the member's tokens, oldest first
        self.seen = {}  # email -> the time of the last request

    # POST /login
    def login(self, email, password, device):
        if not self.members.has(email):
            return {"error": "no_such_email"}
        if not self.members.check(email, password):
            return {"error": "wrong_password"}
        token = secrets.token_urlsafe(24)
        self.sessions[token] = {"token": token, "email": email, "device": device}
        self.tokens.setdefault(email, []).append(token)
        self.seen[email] = self.now()
        return {"token": token}

    # The session behind a token, or None. The server asks this before every page that needs a login.
    def find(self, token):
        session = self.sessions.get(token)
        if session is None or self.now() - self.seen[session["email"]] >= IDLE:
            return None
        self.seen[session["email"]] = self.now()
        return session

    # GET /devices
    def devices(self, session):
        return {"devices": [self.sessions[token]["device"] for token in self.tokens[session["email"]]]}

    # POST /logout
    def logout(self, session):
        self.tokens[session["email"]].remove(session["token"])
        return {}

    # POST /logout-everywhere
    def logout_everywhere(self, session):
        tokens = self.tokens[session["email"]]
        ended = 0
        for token in tokens:
            del self.sessions[token]
            tokens.remove(token)
            ended += 1
        return {"ended": ended}

    # POST /password
    def change_password(self, session, old, new):
        if not self.members.check(session["email"], old):
            return {"error": "wrong_password"}
        self.members.set_password(session["email"], new)
        return {"ended": 0}

    # POST /forgot
    def forgot(self, email):
        if not self.members.has(email):
            return {"error": "no_such_email"}
        self.mail.send(email, "here is your link for a new password")
        return {}
