# The server. It is finished: read it, but the work is in seating.py and in the files you add.
import json
import os
import re
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import db
import printer
from seating import Seating

STATUS = {"no_such_room": 404, "room_exists": 409, "student_exists": 409, "already_closed": 409, "not_written_yet": 501}

seating = Seating(db, printer)
seating.open()


class Handler(BaseHTTPRequestHandler):
    def send(self, status, body):
        text = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    def answer(self, right, out):
        self.send(STATUS.get(out["error"], 500) if "error" in out else right, out)

    def serve(self):
        try:
            self.route()
        except Exception:
            traceback.print_exc()
            self.send(500, {"error": "crashed"})

    do_GET = do_POST = serve

    def route(self):
        body = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
        closing = re.fullmatch(r"/rooms/(\w+)/close", self.path)
        if self.command == "POST" and closing:
            return self.answer(200, seating.close_room(closing[1]))
        match self.command, self.path:
            case "POST", "/rooms":
                self.answer(201, seating.add_room(body["room"], body["floor"], body["rows"], body["columns"]))
            case "POST", "/students":
                self.answer(201, seating.add_students(body["students"]))
            case "POST", "/seating":
                self.answer(200, seating.seat_all())
            case "GET", "/seating":
                self.answer(200, seating.plan())
            case "GET", "/slips":
                self.send(200, printer.slips())
            case _:
                self.send(404, {"error": "no_such_page"})

    def log_message(self, *args):
        pass


# Each request has a thread of its own: two of them can be inside seating.py at once.
class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
