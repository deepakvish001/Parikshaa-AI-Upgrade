# The server. It is finished: read it, but the work is in locker.py.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import disk
from locker import Locker

STATUS = {"no_such_file": 404, "over_quota": 413}

locker = Locker(disk, int(os.environ["QUOTA"]))


class Handler(BaseHTTPRequestHandler):
    def send_bytes(self, status, kind, data):
        self.send_response(status)
        self.send_header("content-type", kind)
        self.send_header("content-length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def send(self, status, body):
        self.send_bytes(status, "application/json", json.dumps(body).encode())

    def refuse(self, out):
        self.send(STATUS.get(out["error"], 500), {"error": out["error"]})

    def do_GET(self):
        self.serve(self.get)

    def do_PUT(self):
        self.serve(self.put)

    def do_DELETE(self):
        self.serve(self.delete)

    def serve(self, work):
        try:
            work()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    def file(self):
        found = re.fullmatch(r"/files/(\w+)/([\w.-]+)", self.path)
        return found.groups() if found else None

    def put(self):
        data = self.rfile.read(int(self.headers.get("content-length") or 0))
        if not self.file():
            return self.send(404, {"error": "no_such_page"})
        student, name = self.file()
        out = locker.put(student, name, data)
        if "error" in out:
            return self.refuse(out)
        self.send(201 if out["made"] else 200, {"name": name, "size": len(data)})

    def get(self):
        if self.file():
            out = locker.get(*self.file())
            return self.refuse(out) if "error" in out else self.send_bytes(200, "text/plain; charset=utf-8", out["data"])
        owner = re.fullmatch(r"/students/(\w+)", self.path)
        if owner:
            return self.send(200, locker.page(owner[1]))
        if self.path == "/disk":
            return self.send(200, disk.counts())
        self.send(404, {"error": "no_such_page"})

    def delete(self):
        if not self.file():
            return self.send(404, {"error": "no_such_page"})
        out = locker.remove(*self.file())
        self.refuse(out) if "error" in out else self.send(200, {})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside locker.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
