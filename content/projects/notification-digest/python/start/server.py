# The server. It is finished: read it, but the work is in digest.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import clock
import db
import gateway
from digest import Digest

digest = Digest(db, gateway, clock.now)
digest.open()
digest.tick()


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def serve(self):
        try:
            asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            out = self.work(asked)
            self.send(200, out) if out is not None else self.send(404, {"error": "no_such_page"})
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = do_PUT = serve

    # The answer to a request, or None for a page that is not there.
    def work(self, asked):
        what = f"{self.command} {self.path}"
        if one := re.fullmatch(r"PUT /people/(\w+)", what):
            return digest.choose(one[1], asked)
        if one := re.fullmatch(r"GET /sent/(\w+)", what):
            return {"sent": gateway.sent(one[1])}
        if what == "POST /events":
            return digest.take(asked)
        if what == "POST /clock":
            clock.move(asked["minutes"])
            digest.tick()
            return {}
        if what == "POST /gateway":
            gateway.plan(asked)
            return {}

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside digest.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
