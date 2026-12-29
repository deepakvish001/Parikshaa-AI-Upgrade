# The server. It is finished: read it, but the work is in results.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

import data
from people import who_is
from results import Results

STATUS = {"no_such_result": 404, "not_allowed": 403}
results = Results(data)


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

    def do_PATCH(self):
        self.serve(self.patch)

    def serve(self, work):
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            who = who_is(self.headers.get("authorization"))
            if who is None:
                return self.send(401, {"error": "who_are_you"})
            work(who, body)
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def id(self):
        found = re.fullmatch(r"/results/(\w+)", urlsplit(self.path).path)
        return found and found[1]

    def get(self, who, _):
        url = urlsplit(self.path)
        asked = parse_qs(url.query)
        if url.path == "/results":
            return self.answer(results.list(who, asked.get("student", [None])[0], asked.get("subject", [None])[0]))
        if self.id():
            return self.answer(results.one(who, self.id()))
        self.send(404, {"error": "no_such_page"})

    def patch(self, who, body):
        if self.id():
            return self.answer(results.change(who, self.id(), body))
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
