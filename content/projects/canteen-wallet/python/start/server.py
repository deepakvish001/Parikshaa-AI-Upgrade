# The server. Nothing is wrong here: the bugs are in canteen.py and money.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from canteen import Canteen
from log import log

STATUS = {"no_such_item": 404, "no_such_sale": 404, "too_little_money": 402, "already_refunded": 409}

canteen = Canteen(log)
for item, price in [("chai", "12.00"), ("samosa", "15.50"), ("thali", "60.00")]:
    canteen.set_price(item, price)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = b"" if body is None else json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, right, out):
        self.send(STATUS.get(out["error"], 500) if out and "error" in out else right, out)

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
        name = re.fullmatch(r"/students/(\w+)", self.path)
        if name:
            return self.answer(200, canteen.student(name[1]))
        if self.path == "/day":
            return self.answer(200, canteen.day())
        self.send(404, {"error": "no_such_page"})

    def post(self):
        asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        sale = re.fullmatch(r"/sales/(\w+)/refund", self.path)
        if sale:
            return self.answer(200, canteen.refund(sale[1]))
        if self.path == "/menu":
            return self.answer(200, canteen.set_price(asked["item"], asked["price"]))
        if self.path == "/topups":
            return self.answer(200, canteen.top_up(asked["student"], asked["amount"]))
        if self.path == "/sales":
            return self.answer(201, canteen.buy(asked["student"], asked["item"], asked["count"], asked["tap"]))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside canteen.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
