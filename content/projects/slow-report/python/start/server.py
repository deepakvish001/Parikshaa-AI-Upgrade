# The server. It is finished: read it, but the work is in reports.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import register
from reports import Reports

STATUS = {"no_such_batch": 404, "no_such_student": 404}

reports = Reports(register)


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
            work(json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}"))
        except register.StoreDown:
            self.send(503, {"error": "store_down"})
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def get(self, _):
        report = re.fullmatch(r"/reports/(\w+)/(\d{4}-\d{2})", self.path)
        if report:
            return self.answer(reports.report(report[1], report[2]))
        if self.path == "/store":
            return self.send(200, register.counted())
        self.send(404, {"error": "no_such_page"})

    def post(self, asked):
        batch = re.fullmatch(r"/marks/(\w+)", self.path)
        if batch:
            if not register.has(batch[1], asked["student"]):
                return self.answer({"error": "no_such_student"})
            return self.answer(reports.mark(batch[1], asked["student"], asked["day"], asked["marks"]))
        if self.path == "/store":
            register.count_anew(asked.get("down", False))
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside reports.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
