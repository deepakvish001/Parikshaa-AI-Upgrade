# The server. It is finished: read it, but the work is in agent.py.
import json
import os
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from agent import Agent
from model import model
from tools import desk, tools

agent = Agent(model, tools)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def do_GET(self):
        self.send(200, desk) if self.path == "/desk" else self.send(404, {"error": "no_such_page"})

    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        if self.path != "/ask":
            return self.send(404, {"error": "no_such_page"})
        try:
            out = agent.ask(body["question"])
        except Exception:
            traceback.print_exc()
            return self.send(500, {"error": "crashed"})
        self.send(200, out)

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two questions can be inside agent.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
