# This is the file you change. server.py calls it for every request.


class Seats:
    def __init__(self, seats, hold_ms, now, store):
        self.seats = seats  # ["A1", "A2", ...]
        self.hold_ms = hold_ms  # how long a hold lasts, in milliseconds
        self.now = now  # now() is the time in milliseconds; the checks move it
        self.store = store  # store.log(text), store.read(), store.write(items)
        self.holds = {}  # id -> hold

    # Called once, when the server starts.
    def open(self):
        pass

    # GET /seats
    def free(self):
        return self.seats

    # POST /holds
    def hold(self, seat, user):
        if seat not in self.seats:
            return {"error": "no_such_seat"}
        # Every try is written down first.
        self.store.log(f"{user} wants {seat}")
        id = str(len(self.holds) + 1)
        hold = {"id": id, "seat": seat, "user": user, "until": self.now() + self.hold_ms}
        self.holds[id] = hold
        return hold

    # POST /holds/:id/pay
    def pay(self, id):
        return {"error": "not_written_yet"}
