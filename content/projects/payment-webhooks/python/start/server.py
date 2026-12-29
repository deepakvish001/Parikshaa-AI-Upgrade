# The server. It is finished: read it, but the work is in payments.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import db
import receipts
from payments import Payments

STATUS = {"bad_signature": 401, "bad_event": 400, "no_such_payment": 404, "not_written_yet": 501}

payments = Payments(os.environ["GATEWAY_WORD"], db, receipts)
payments.open()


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
        one = re.fullmatch(r"/payments/(\w+)", self.path)
        if one:
            return self.answer(payments.payment(one[1]))
        if self.path == "/ledger":
            return self.answer(payments.ledger())
        if self.path == "/receipts":
            return self.send(200, {"sent": receipts.sent()})
        self.send(404, {"error": "no_such_page"})

    def post(self):
        raw = self.rfile.read(int(self.headers.get("content-length") or 0))
        if self.path == "/webhooks":
            return self.answer(payments.receive(raw, self.headers.get("x-signature")))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside payments.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
