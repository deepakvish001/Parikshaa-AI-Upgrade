# The server. It is finished: read it, but the work is in parse.py and run.py.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from errors import QueryError
from parse import parse
from run import run

tables = json.loads(Path("tables.json").read_text(encoding="utf-8"))


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def do_GET(self):
        self.send(404, {"error": "no_such_page"})

    def do_POST(self):
        try:
            asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            if self.path != "/query":
                return self.send(404, {"error": "no_such_page"})
            columns, rows = run(parse(asked["sql"]), tables)
            self.send(200, {"columns": columns, "rows": rows})
        except QueryError as error:
            self.send(400, {"error": error.error, "at": error.at, "word": error.word})
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
