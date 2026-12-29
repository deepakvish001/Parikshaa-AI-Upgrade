# The server. It is finished: read it, but the work is in print_queue.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import db
from print_queue import Queue

STATUS = {"no_such_job": 404, "not_yours": 409}

# This clock stands still, also over a restart. Only the checks move it, with POST /clock, so nobody has to wait.
CLOCK = Path("clock.txt")
time = int(CLOCK.read_text()) if CLOCK.exists() else 1_784_518_200_000

queue = Queue(lambda: time, db)
queue.open()


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body=None):
        text = b"" if body is None else json.dumps(body).encode()
        self.send_response(status)
        if status != 204:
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
        one = re.fullmatch(r"/jobs/(\d+)", self.path)
        if one:
            return self.answer(200, queue.job(int(one[1])))
        if self.path == "/dead":
            return self.send(200, {"jobs": queue.dead()})
        self.send(404, {"error": "no_such_page"})

    def post(self):
        global time
        asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        ended = re.fullmatch(r"/jobs/(\d+)/(done|failed)", self.path)
        if ended:
            tell = queue.done if ended[2] == "done" else queue.failed
            return self.answer(200, tell(int(ended[1]), asked["worker"]))
        if self.path == "/jobs":
            return self.answer(201, queue.add(asked["what"], asked["priority"], asked.get("after", 0)))
        if self.path == "/take":
            taken = queue.take(asked["worker"])
            return self.send(204) if taken is None else self.send(200, taken)
        if self.path == "/clock":
            time += asked["ms"]
            CLOCK.write_text(str(time))
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside print_queue.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
