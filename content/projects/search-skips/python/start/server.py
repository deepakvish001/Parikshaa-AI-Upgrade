# The server. It is finished: read it, but the work is in search.py.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

import db
from search import Search

search = Search(db.all)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def do_GET(self):
        self.serve(self.get)

    def do_POST(self):
        self.serve(self.post)

    def serve(self, work):
        try:
            if urlsplit(self.path).path != "/books":
                return self.send(404, {"error": "no_such_page"})
            work()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def post(self):
        asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)))
        self.send(201, {"id": db.add(asked["title"], asked["writer"], asked["price"])})

    def get(self):
        asked = {name: values[0] for name, values in parse_qs(urlsplit(self.path).query, keep_blank_values=True).items()}
        page, size = asked.get("page", "1"), asked.get("size", "10")
        if not (page.isdecimal() and size.isdecimal() and int(page) >= 1 and 1 <= int(size) <= 50):
            return self.send(400, {"error": "bad_page"})
        found = search.find(asked.get("q", ""), int(page), int(size))
        db.tidy()
        self.send(200, found)

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
