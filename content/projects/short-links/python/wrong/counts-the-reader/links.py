# This is the file you change. server.py calls it for every request.
import re
import threading

DAY = 24 * 60 * 60 * 1000


def shown(link):
    return {"code": link["code"], "url": link["url"], "ends": link["ends"]}


class Links:
    def __init__(self, now, codes):
        self.now = now
        self.codes = codes
        # An ended link stays here: its code is on old posters, so nobody else may get it.
        self.links = {}  # code -> {"code", "url", "owner", "visits", "ends"}
        # Requests run in threads at the same time: one at a time looks and changes.
        self.lock = threading.Lock()

    def live(self, link):
        return self.now() < link["ends"]

    # POST /links. `code` is None when the person leaves the choice to us.
    def make(self, owner, url, days, code):
        if code is not None and not re.fullmatch(r"[a-z0-9-]{3,20}", code):
            return {"error": "bad_code"}
        while True:
            # The box is slow, so not under the lock.
            wanted = code if code is not None else self.codes.draw()
            with self.lock:
                for link in self.links.values():
                    if link["owner"] == owner and link["url"] == url and self.live(link):
                        return {"made": False, "link": shown(link)}
                if wanted not in self.links:
                    link = {"code": wanted, "url": url, "owner": owner, "visits": 0, "ends": self.now() + days * DAY}
                    self.links[wanted] = link
                    return {"made": True, "link": shown(link)}
            # The box can draw again. A person must choose again.
            if code is not None:
                return {"error": "code_taken"}

    # GET /go/:code
    def open(self, code):
        with self.lock:
            link = self.links.get(code)
            if link is None:
                return {"error": "no_such_link"}
            if not self.live(link):
                return {"error": "link_ended"}
            link["visits"] += 1
            return {"to": link["url"]}

    # GET /links/:code
    def about(self, code):
        with self.lock:
            link = self.links.get(code)
            if link is None:
                return {"error": "no_such_link"}
            link["visits"] += self.live(link)
            return {**link, "live": self.live(link)}
