# Holds and payments. server.py calls this for every request.
import itertools
import threading

KEPT = 10 * 60_000


class Orders:
    def __init__(self, shelf, bank, now):
        self.shelf = shelf  # read(item), write(item, count), change([(item, by)])
        self.bank = bank  # charge(card, id)
        self.now = now  # now() is the time in milliseconds
        self.holds = {}  # id -> {"cart", "until", "state"}
        self.numbers = itertools.count(1)
        self.lock = threading.Lock()

    # POST /holds. The cart is a list of {"item", "count"}.
    def hold(self, cart):
        for line in cart:
            if self.shelf.read(line["item"]) is None:
                return {"error": "no_such_item", "item": line["item"]}
        # The shelf looks and takes in one step, the whole cart or nothing. What we read ourselves would be old by now.
        wanted = {}
        for line in cart:
            wanted[line["item"]] = wanted.get(line["item"], 0) + line["count"]
        left = {item: self.shelf.read(item) - count for item, count in wanted.items()}
        short = next((item for item, count in left.items() if count < 0), None)
        if short is None:
            for item, count in left.items():
                self.shelf.write(item, count)
        if short is not None:
            return {"error": "not_enough", "item": short}
        id = f"h{next(self.numbers)}"
        self.holds[id] = {"cart": cart, "until": self.now() + KEPT, "state": "open"}
        return {"hold": id, "state": "open"}

    # GET /holds/:id
    def one(self, id):
        hold = self.holds.get(id)
        return {"error": "no_such_hold"} if hold is None else {"hold": id, "state": hold["state"]}

    # The only way out of "open". Of two that come in one moment, one gets False.
    def leave(self, hold, state):
        with self.lock:
            if hold["state"] != "open":
                return False
            hold["state"] = state
            return True

    # Puts the things of a hold back. Only for whoever has just closed it.
    def put_back(self, hold):
        self.shelf.change([(line["item"], line["count"]) for line in hold["cart"]])

    # POST /holds/:id/pay
    def pay(self, id, card):
        hold = self.holds.get(id)
        if hold is None:
            return {"error": "no_such_hold"}
        # While the bank thinks, the hold is no longer open: nobody else can pay, cancel or end it.
        if not self.leave(hold, "paying"):
            return {"error": "not_open"}
        if self.bank.charge(card, id):
            hold["state"] = "paid"
            return self.one(id)
        hold["state"] = "failed"
        self.put_back(hold)
        return {"error": "payment_failed"}

    # POST /holds/:id/cancel
    def cancel(self, id):
        hold = self.holds.get(id)
        if hold is None:
            return {"error": "no_such_hold"}
        if not self.leave(hold, "cancelled"):
            return {"error": "not_open"}
        self.put_back(hold)
        return self.one(id)

    # The server calls this whenever the clock has moved.
    def sweep(self):
        for hold in list(self.holds.values()):
            if self.now() >= hold["until"] and self.leave(hold, "ended"):
                self.put_back(hold)
