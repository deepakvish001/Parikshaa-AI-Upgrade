# The server. Nothing is wrong here: the bugs are in hooks.py.
import json
import os
import traceback
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from hooks import Hooks
from shop import orders, sms

STATUS = {"not_accepted": 401, "bad_message": 400, "no_such_order": 404}


def at(hour, minute):
    return int(datetime(2026, 11, 2, hour, minute, tzinfo=timezone.utc).timestamp() * 1000)


# This clock stands still at 10:00 in India. Only the checks move it, with POST /clock.
clock = {"ms": at(4, 30)}

# The partner is changing its key. Until noon in India it may use either one.
keys = [
    {"secret": os.environ["OLD_KEY"], "until": at(6, 30)},
    {"secret": os.environ["NEW_KEY"], "until": None},
]

hooks = Hooks(keys, orders, sms, now=lambda: clock["ms"])


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, out):
        self.send(STATUS.get(out["error"], 500) if "error" in out else 200, out)

    def serve(self):
        try:
            self.route()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = serve

    def route(self):
        raw = self.rfile.read(int(self.headers.get("content-length") or 0))
        if self.command == "POST" and self.path == "/hooks":
            return self.answer(hooks.receive(raw, self.headers.get("x-time"), self.headers.get("x-signature")))
        if self.command == "GET" and self.path.startswith("/orders/"):
            return self.answer(orders.get(self.path[8:], {"error": "no_such_order"}))
        if self.command == "GET" and self.path == "/sms":
            return self.send(200, sms.sent)
        if self.command == "POST" and self.path == "/clock":
            clock["ms"] += json.loads(raw)["ms"]
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two messages can be inside hooks.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
