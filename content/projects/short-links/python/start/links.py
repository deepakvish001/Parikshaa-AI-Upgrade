# This is the file you change. server.py calls it for every request.

DAY = 24 * 60 * 60 * 1000


class Links:
    def __init__(self, now, codes):
        self.now = now  # now() is the time in milliseconds; the checks move it
        self.codes = codes  # codes.draw() is a short code, perhaps one that is taken
        self.links = {}  # code -> {"code", "url", "owner", "visits", "ends"}

    # POST /links. `code` is None when the person leaves the choice to us.
    # Gives {"made": True, "link": {"code", "url", "ends"}}, "made": False for a link that was there, or {"error"}.
    def make(self, owner, url, days, code):
        drawn = self.codes.draw()
        ends = self.now() + days * DAY
        self.links[drawn] = {"code": drawn, "url": url, "owner": owner, "visits": 0, "ends": ends}
        return {"made": True, "link": {"code": drawn, "url": url, "ends": ends}}

    # GET /go/:code. Gives {"to": the long address} or {"error"}.
    def open(self, code):
        return {"error": "no_such_link"}

    # GET /links/:code. Gives {"code", "url", "owner", "visits", "ends", "live"} or {"error"}.
    def about(self, code):
        return {"error": "no_such_link"}
