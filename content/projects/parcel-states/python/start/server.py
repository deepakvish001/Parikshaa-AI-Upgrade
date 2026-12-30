# The server. It is finished: read it, but the work is in parcels.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import store
from parcels import Parcels

STATUS = {"no_such_state": 400, "no_such_parcel": 404}
FIELDS = ["scan", "parcel", "state", "place", "at"]

parcels = Parcels(store)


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
        one = re.fullmatch(r"/parcels/(\w+)", self.path)
        if one:
            return self.answer(parcels.page(one[1]))
        self.send(404, {"error": "no_such_page"})

    def post(self):
        asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        if self.path == "/scans":
            return self.answer(parcels.take({field: asked[field] for field in FIELDS}))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside parcels.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
