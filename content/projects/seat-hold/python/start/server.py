# The server. It is finished: read it, but the work is in seats.py.
import json
import os
import re
import time
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import store
from seats import Seats

STATUS = {"no_such_seat": 404, "no_such_hold": 404, "seat_taken": 409, "hold_over": 410, "not_written_yet": 501}

# The checks move the clock with POST /clock, so nobody has to wait 5 minutes.
ahead = 0


def now():
    return int(time.time() * 1000) + ahead


seats = Seats(["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8"], 5 * 60 * 1000, now, store)
seats.open()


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

    def body(self):
        text = self.rfile.read(int(self.headers.get("content-length") or 0))
        return json.loads(text) if text else {}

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
        if self.path == "/seats":
            return self.send(200, {"free": seats.free()})
        self.send(404, {"error": "no_such_page"})

    def post(self):
        global ahead
        if self.path == "/holds":
            asked = self.body()
            return self.answer(201, seats.hold(asked["seat"], asked["user"]))
        pay = re.fullmatch(r"/holds/(\w+)/pay", self.path)
        if pay:
            return self.answer(200, seats.pay(pay[1]))
        if self.path == "/clock":
            ahead += self.body()["minutes"] * 60 * 1000
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside seats.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
