# The server. It is finished: read it, but the work is in links.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import codes
from links import Links

STATUS = {"bad_code": 400, "no_such_link": 404, "code_taken": 409, "link_ended": 410}

# This clock stands still. Only the checks move it, with POST /clock, so nobody has to wait a week.
time = 1_784_518_200_000

links = Links(lambda: time, codes)


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body, headers={}):
        text = json.dumps(body).encode()
        self.send_response(status)
        for name, value in {"content-type": "application/json", "content-length": str(len(text)), **headers}.items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(text)

    def refuse(self, out):
        self.send(STATUS.get(out["error"], 500), {"error": out["error"]})

    def do_GET(self):
        self.serve(self.get)

    def do_POST(self):
        self.serve(self.post)

    def serve(self, work):
        try:
            work()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def get(self):
        found = re.fullmatch(r"/(go|links)/([\w-]+)", self.path)
        if not found:
            return self.send(404, {"error": "no_such_page"})
        page, code = found.groups()
        out = links.open(code) if page == "go" else links.about(code)
        if "error" in out:
            return self.refuse(out)
        if page == "go":
            return self.send(302, {}, {"location": out["to"]})
        self.send(200, out)

    def post(self):
        global time
        asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        if self.path == "/links":
            out = links.make(asked["owner"], asked["url"], asked["days"], asked.get("code"))
            if "error" in out:
                return self.refuse(out)
            return self.send(201 if out["made"] else 200, out["link"])
        if self.path == "/clock":
            time += asked["ms"]
            return self.send(200, {})
        self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside links.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
