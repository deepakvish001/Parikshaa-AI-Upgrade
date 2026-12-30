# The server. It is finished: read it, but the work is in engine.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import till
from engine import Engine

STATUS = {
    "till_refused": 402, "no_such_coupon": 404, "no_such_order": 404, "used_already": 409, "used_up": 409, "cancelled_already": 409,
    "too_many_coupons": 422, "not_together": 422, "below_minimum": 422,
}

with open(os.environ["COUPONS_FILE"], encoding="utf-8") as f:
    coupons = {coupon["code"]: coupon for coupon in json.load(f)}
engine = Engine(coupons, till)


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
        self.serve(self.get)

    def do_POST(self):
        self.serve(self.post)

    def serve(self, work):
        try:
            work()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def get(self):
        code = re.fullmatch(r"/coupons/(\w+)", self.path)
        if code:
            return self.answer(200, engine.coupon(code[1]))
        if self.path == "/till":
            return self.send(200, {"sum": till.sum()})
        self.send(404, {"error": "no_such_page"})

    def post(self):
        asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        order = re.fullmatch(r"/orders/(\w+)/cancel", self.path)
        if order:
            return self.answer(200, engine.cancel(order[1]))
        if self.path == "/quotes":
            return self.answer(200, engine.quote(asked["student"], asked["bill"], asked["codes"]))
        if self.path == "/orders":
            return self.answer(201, engine.pay(asked["student"], asked["bill"], asked["codes"]))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside engine.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
