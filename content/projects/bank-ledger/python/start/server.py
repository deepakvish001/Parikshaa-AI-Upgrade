# The server. It is finished: read it, but the work is in ledger.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import clock
import db
from ledger import Ledger

STATUS = {"no_such_account": 404, "no_such_transfer": 404, "bad_amount": 400, "bad_date": 400, "account_exists": 409, "key_used": 409, "too_little_money": 409, "not_written_yet": 501}

ledger = Ledger(db, clock.today)
ledger.open()
ledger.tick()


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

    def serve(self):
        try:
            self.work(json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}"))
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = serve

    def work(self, asked):
        what = f"{self.command} {self.path}"
        if one := re.fullmatch(r"GET /accounts/(\w+)", what):
            return self.answer(200, ledger.account(one[1]))
        if one := re.fullmatch(r"GET /transfers/(\w+)", what):
            return self.answer(200, ledger.transfer(one[1]))
        if what == "GET /ledger":
            return self.answer(200, ledger.book())
        if what == "POST /accounts":
            return self.answer(201, ledger.add_account(asked))
        if what == "POST /transfers":
            return self.answer(201, ledger.send(asked))
        if what == "POST /clock":
            clock.move(asked["days"])
            ledger.tick()
            return self.send(200, {"today": clock.today()})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside ledger.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
