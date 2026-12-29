# The server. It is finished: read it, but the work is in agent.py.
import json
import os
import re
import traceback
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import db
from agent import Agent
from model import model
from tools import office, tools

STATUS = {"no_such_task": 404, "no_such_approval": 404, "already_answered": 409, "too_late": 410, "yes_or_no": 400}

# This clock stands still, also over a restart. Only the checks move it, with POST /clock.
CLOCK = Path("clock.txt")
if not CLOCK.exists():
    CLOCK.write_text(str(int(datetime(2026, 11, 2, 4, 30, tzinfo=timezone.utc).timestamp() * 1000)))

agent = Agent(model, tools, db, now=lambda: int(CLOCK.read_text()))
agent.open()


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
        one = re.fullmatch(r"/(tasks|approvals)/(\d+)", self.path)
        match self.command, one[1] if one else self.path:
            case "POST", "/tasks":
                self.answer(agent.start(body["text"]))
            case "GET", "tasks":
                self.answer(agent.task(int(one[2])))
            case "POST", "approvals":
                self.answer(agent.press(int(one[2]), body.get("answer"), body.get("by")))
            case "GET", "/office":
                self.send(200, office)
            case "POST", "/clock":
                CLOCK.write_text(str(int(CLOCK.read_text()) + body["ms"]))
                self.send(200, {})
            case _:
                self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two people can be inside agent.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
