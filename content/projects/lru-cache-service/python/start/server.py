# The server. It is finished: read it, but the work is in cache.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import catalogue
from cache import Cache

# This clock stands still. Only the checks move it, with POST /clock, so nobody has to wait a minute.
time = 1_784_518_200_000

cache = Cache(int(os.environ["CACHE_SIZE"]), int(os.environ["CACHE_MS"]), lambda: time, catalogue)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, book):
        self.send(404, {"error": "no_such_book"}) if book is None else self.send(200, book)

    def do_GET(self):
        self.serve(self.get)

    def do_POST(self):
        self.serve(self.post)

    def do_PUT(self):
        self.serve(self.put)

    def serve(self, work):
        try:
            work()
        except catalogue.CatalogueDown:
            self.send(502, {"error": "catalogue_down"})
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def body(self):
        return json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")

    def get(self):
        one = re.fullmatch(r"/books/(\w+)", self.path)
        if one:
            return self.answer(cache.get(one[1]))
        if self.path == "/reads":
            return self.send(200, catalogue.counts())
        self.send(404, {"error": "no_such_page"})

    def put(self):
        asked = self.body()
        one = re.fullmatch(r"/books/(\w+)", self.path)
        if one:
            return self.answer(cache.change(one[1], asked["title"], asked["shelf"]))
        self.send(404, {"error": "no_such_page"})

    def post(self):
        global time
        asked = self.body()
        if self.path == "/clock":
            time += asked["ms"]
            return self.send(200, {})
        if self.path == "/plug":
            catalogue.set_down(asked["out"])
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside cache.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
