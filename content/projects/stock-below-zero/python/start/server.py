# The server. It is finished: read it, but the work is in orders.py.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import bank
import shelf
from orders import Orders

STATUS = {"no_such_item": 404, "no_such_hold": 404, "bad_cart": 400, "not_enough": 409, "not_open": 409, "payment_failed": 402}

# This clock stands still. Only POST /clock moves it, so nobody has to wait ten minutes.
time = 1_791_610_200_000

orders = Orders(shelf, bank, lambda: time)


def is_line(line):
    return isinstance(line.get("item"), str) and type(line.get("count")) is int and line["count"] > 0


def is_cart(cart):
    return isinstance(cart, list) and len(cart) > 0 and all(is_line(line) for line in cart)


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
            asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            work(self.path.split("/")[1:], asked)
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def get(self, path, _):
        match path:
            case ["holds", id]:
                return self.answer(200, orders.one(id))
            case ["items", item]:
                free = shelf.read(item)
                return self.answer(200, {"error": "no_such_item", "item": item} if free is None else {"item": item, "free": free})
            case ["charges"]:
                return self.send(200, {"charges": bank.charges()})
        self.send(404, {"error": "no_such_page"})

    def post(self, path, asked):
        global time
        match path:
            case ["holds"]:
                return self.answer(201, orders.hold(asked["cart"]) if is_cart(asked.get("cart")) else {"error": "bad_cart"})
            case ["holds", id, "pay"]:
                return self.answer(200, orders.pay(id, asked["card"]))
            case ["holds", id, "cancel"]:
                return self.answer(200, orders.cancel(id))
            case ["clock"]:
                time += asked["ms"]
                # In life this runs every minute.
                orders.sweep()
                return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside orders.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
