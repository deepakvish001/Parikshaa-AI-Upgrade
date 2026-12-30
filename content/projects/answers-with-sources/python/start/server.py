# The server. It is finished: read it, but the work is in notes.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from model import model, seen
from notes import Notes

notes = Notes(model)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, out):
        self.send(404 if out.get("error") == "no_such_note" else 200, out)

    def serve(self):
        try:
            self.route()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_PUT = do_POST = serve

    def route(self):
        body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        name = re.fullmatch(r"/notes/(\w+)", self.path)
        if self.command == "PUT" and name:
            return self.answer(notes.put(name[1], body["text"]))
        if self.command == "GET" and name:
            return self.answer(notes.get(name[1]))
        if self.command == "POST" and self.path == "/ask":
            return self.answer(notes.ask(body["question"]))
        if self.command == "GET" and self.path == "/model":
            return self.send(200, seen)
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
