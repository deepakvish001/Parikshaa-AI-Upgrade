# The server. It is finished: read it, but the work is in gate.py.
import json
import os
import traceback
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from gate import Gate
from models import calls, models, tokens_of

STATUS = {"no_such_team": 404, "over_budget": 402, "model_failed": 502}

# What each team may spend in one day, in paise.
budgets = {"fest": 500, "library": 150, "placement": 1000}

# This clock stands still at 10:00 in India. Only the checks move it, with POST /clock.
clock = {"ms": int(datetime(2026, 11, 2, 4, 30, tzinfo=timezone.utc).timestamp() * 1000)}

gate = Gate(models, tokens_of, budgets, lambda: clock["ms"])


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

    def serve(self):
        try:
            self.route()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = serve

    def route(self):
        body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        match self.command, self.path:
            case "POST", "/ask":
                self.answer(gate.ask(body["team"], body["question"]))
            case "GET", "/report":
                self.answer(gate.report())
            case "GET", "/calls":
                self.send(200, calls)
            case "POST", "/clock":
                clock["ms"] += body["ms"]
                self.send(200, {})
            case _:
                self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: many of them can be inside gate.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
