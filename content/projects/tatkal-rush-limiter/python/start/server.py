# The server. It is finished: read it, but the work is in limiter.py.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from limiter import Limiter
from rules import rule_of

# This clock stands still. Only the checks move it, with POST /clock, so nobody has to wait a minute.
time = 1_793_593_800_000

limiter = Limiter(lambda: time, rule_of)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body, headers={}):
        text = json.dumps(body).encode()
        self.send_response(status)
        for name, value in {"content-type": "application/json", "content-length": str(len(text)), **headers}.items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(text)

    # {"left"} lets the request through, {"wait"} sends it back.
    def answer(self, out):
        if "wait" not in out:
            return self.send(200, {"left": out["left"]})
        self.send(429, {"error": "too_many", "wait": out["wait"]}, {"retry-after": str(out["wait"])})

    def do_GET(self):
        self.send(404, {"error": "no_such_page"})

    def do_POST(self):
        try:
            self.post(json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}"))
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def post(self, asked):
        global time
        if self.path == "/book":
            return self.answer(limiter.book(asked["user"]))
        if self.path == "/search":
            return self.answer(limiter.search(asked["user"]))
        if self.path == "/clock":
            time += asked["ms"]
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside limiter.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
