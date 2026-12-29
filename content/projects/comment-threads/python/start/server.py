# The server. It is finished: it reads the request and hands it to app.py, which is yours.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, urlsplit

import db
from app import handle


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def serve(self):
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            url = urlsplit(self.path)
            if (self.command, url.path) == ("GET", "/meter"):
                return self.send(200, db.read())
            self.send(*handle(self.command, url.path, dict(parse_qsl(url.query)), body))
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = do_PUT = do_DELETE = serve

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside app.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
