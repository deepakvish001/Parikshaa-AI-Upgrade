# The server. It is finished: read it, but the work is in orders.py.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import db
import kitchen
from orders import Orders

STATUS = {"who_are_you": 401, "no_key": 400, "bad_order": 400, "no_such_item": 404, "still_working": 409, "key_used": 422, "kitchen_closed": 503}
MENU = {"dal-rice": 60, "paratha": 25, "poha": 30}

orders = Orders(db, kitchen, MENU)
orders.open()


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
            self.page(f"{self.command} {self.path}", asked)
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def page(self, page, asked):
        if page == "GET /kitchen":
            return self.send(200, {"cooked": kitchen.cooked()})
        if page == "POST /kitchen":
            kitchen.set_open(asked["open"])
            return self.send(200, {})
        # In life this name comes from a login.
        shopper = self.headers.get("x-shopper")
        if shopper is None:
            return self.answer(200, {"error": "who_are_you"})
        if page == "GET /orders":
            return self.answer(200, orders.of(shopper))
        if page == "POST /orders":
            key, item, count = self.headers.get("x-key"), asked.get("item"), asked.get("count")
            if key is None:
                return self.answer(201, {"error": "no_key"})
            if not isinstance(item, str) or type(count) is not int or count < 1:
                return self.answer(201, {"error": "bad_order"})
            return self.answer(201, orders.order(shopper, key, item, count))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside orders.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
