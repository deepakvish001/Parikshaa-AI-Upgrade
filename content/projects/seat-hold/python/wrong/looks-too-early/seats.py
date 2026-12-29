# This is the file you change. server.py calls it for every request.
import threading


class Seats:
    def __init__(self, seats, hold_ms, now, store):
        self.seats = seats
        self.hold_ms = hold_ms
        self.now = now
        self.store = store
        self.holds = {}  # id -> hold
        self.sold = set()  # seats, for ever
        self.paid = set()  # the ids of the holds that were paid
        # Requests run in threads at the same time: one at a time looks at all this and changes it.
        self.lock = threading.Lock()

    # Called once, when the server starts.
    def open(self):
        self.sold = set(self.store.read())

    # Sold, or held by a hold that is not over. Nothing removes an old hold: the clock alone ends it.
    def taken(self, seat):
        return seat in self.sold or any(h["seat"] == seat and h["until"] > self.now() for h in self.holds.values())

    # GET /seats
    def free(self):
        with self.lock:
            return [seat for seat in self.seats if not self.taken(seat)]

    # POST /holds
    def hold(self, seat, user):
        if seat not in self.seats:
            return {"error": "no_such_seat"}
        with self.lock:
            if self.taken(seat):
                return {"error": "seat_taken"}
        # Every try is written down first. The disk is slow, so not under the lock.
        self.store.log(f"{user} wants {seat}")
        with self.lock:
            id = str(len(self.holds) + 1)
            hold = {"id": id, "seat": seat, "user": user, "until": self.now() + self.hold_ms}
            self.holds[id] = hold
            return hold

    # POST /holds/:id/pay
    def pay(self, id):
        with self.lock:
            hold = self.holds.get(id)
            if hold is None:
                return {"error": "no_such_hold"}
            answer = {"seat": hold["seat"], "state": "sold"}
            if id in self.paid:
                return answer
            if hold["until"] <= self.now():
                return {"error": "hold_over"}
            self.paid.add(id)
            self.sold.add(hold["seat"])
            self.store.write(sorted(self.sold))
            return answer
