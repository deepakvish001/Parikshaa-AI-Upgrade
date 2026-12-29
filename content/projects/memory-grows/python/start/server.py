# The server. It is finished: read it, but the work is in live.py.
import json
import os
import threading
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

import clock
import painter
from burst import BURSTS, memory
from live import Live
from phone import Phone

STATUS = {"no_such_match": 404, "match_exists": 409}

live = Live(clock.every, painter.draw)
phones = {}
# One request at a time calls live.py, so nothing in there needs a lock.
one_at_a_time = threading.Lock()


def phone(name):
    return phones.setdefault(name, Phone(name))


# The right status, and what to answer.
def page(method, path, asked, query):
    match [method, *path]:
        case ["POST", "matches"]:
            return 201, live.open(asked["match"])
        case ["DELETE", "matches", name]:
            return 200, live.close(name)
        case ["POST", "matches", name, "events"]:
            return 201, live.say(name, asked["text"])
        case ["GET", "matches", name, "events"]:
            return 200, live.events(name, int(query.get("after", ["0"])[0]))
        case ["POST", "matches", name, "phones"]:
            return 200, live.join(name, phone(asked["phone"]))
        case ["DELETE", "matches", name, "phones", phone_name]:
            return 200, live.leave(name, phone(phone_name))
        case ["GET", "cards", name]:
            return 200, live.card(name)
        # The rest is not for you to write.
        case ["GET", "phones", name]:
            return 200, {"heard": phone(name).heard}
        case ["POST", "phones", name]:
            phone(name).on = asked["on"]
            return 200, {}
        case ["GET", "drawn"]:
            return 200, {"drawn": painter.count()}
        case ["POST", "clock"]:
            return 200, clock.move(asked["ms"])
        case ["POST", "burst"]:
            return 200, BURSTS[asked["kind"]](live)
        case ["GET", "memory"]:
            return 200, {"mb": memory()}
    return 404, {"error": "no_such_page"}


class Handler(BaseHTTPRequestHandler):
    def do(self):
        try:
            asked = json.loads(self.rfile.read(int(self.headers.get("content-length") or 0)) or "{}")
            url = urlsplit(self.path)
            with one_at_a_time:
                right, out = page(self.command, url.path.split("/")[1:], asked, parse_qs(url.query))
                status, text = STATUS.get((out or {}).get("error"), right), json.dumps(out or {}).encode()
        except Exception:
            traceback.print_exc()
            status, text = 500, b'{"error": "crashed"}'
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(text)))
        self.end_headers()
        self.wfile.write(text)

    do_GET = do_POST = do_DELETE = do

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 64


Server(("", int(os.environ["PORT"])), Handler).serve_forever()
