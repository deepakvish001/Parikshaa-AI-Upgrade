# The server. It is finished: read it, but the work is in sessions.py.
import json
import os
import re
import threading
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import mail
import members
from sessions import Sessions

STATUS = {"wrong_login": 401, "log_in_first": 401, "wrong_password": 403, "no_such_email": 404}

# This clock stands still. Only POST /clock moves it, so nobody has to wait half an hour.
time = 1_785_731_400_000

sessions = Sessions(members, mail, lambda: time)
# One request at a time calls sessions.py, so nothing in there needs a lock.
one_at_a_time = threading.Lock()


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, right, out):
        self.send(STATUS.get(out["error"], 500) if "error" in out else right, out)

    def do_GET(self):
        self.serve()

    def do_POST(self):
        self.serve()

    def serve(self):
        try:
            asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            with one_at_a_time:
                self.page(f"{self.command} {self.path}", asked)
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def page(self, page, asked):
        global time
        if page == "POST /clock":
            time += asked["ms"]
            return self.send(200, {})
        if page == "POST /login":
            return self.answer(200, sessions.login(asked["email"], asked["password"], asked["device"]))
        if page == "POST /forgot":
            return self.answer(202, sessions.forgot(asked["email"]))

        # Everything below is for somebody who is logged in.
        token = re.fullmatch(r"Bearer ([\w-]+)", self.headers.get("authorization") or "")
        session = sessions.find(token[1]) if token else None
        if session is None:
            return self.answer(200, {"error": "log_in_first"})
        if page == "GET /me":
            return self.answer(200, {"name": members.name(session["email"]), "device": session["device"]})
        if page == "GET /devices":
            return self.answer(200, sessions.devices(session))
        if page == "POST /logout":
            return self.answer(200, sessions.logout(session))
        if page == "POST /logout-everywhere":
            return self.answer(200, sessions.logout_everywhere(session))
        if page == "POST /password":
            return self.answer(200, sessions.change_password(session, asked["old"], asked["new"]))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
