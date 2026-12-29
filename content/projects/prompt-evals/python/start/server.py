# The server. It is finished: read it, but the work is in evals.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

from evals import Evals
from model import model, seen

evals = Evals(model, at_once=4)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, out):
        self.send(404 if out.get("error") == "no_such_run" else 200, out)

    def serve(self):
        try:
            self.route()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = serve

    def route(self):
        url = urlsplit(self.path)
        run = re.fullmatch(r"/runs/(\w+)", url.path)
        if self.command == "POST" and url.path == "/runs":
            body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)))
            return self.answer(evals.run(body["prompt"], body["cases"]))
        if self.command == "GET" and run:
            return self.answer(evals.get(run[1]))
        if self.command == "GET" and url.path == "/compare":
            asked = parse_qs(url.query)
            return self.answer(evals.compare(asked["before"][0], asked["after"][0]))
        if self.command == "GET" and url.path == "/model":
            return self.send(200, seen)
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two runs can be inside evals.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
