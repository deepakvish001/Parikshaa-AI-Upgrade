# Holds and payments. server.py calls this for every request.
import itertools

KEPT = 10 * 60_000


class Orders:
    def __init__(self, shelf, bank, now):
        self.shelf = shelf  # read(item), write(item, count), change([(item, by)])
        self.bank = bank  # charge(card, id)
        self.now = now  # now() is the time in milliseconds
        self.holds = {}  # id -> {"cart", "until", "state"}
        self.numbers = itertools.count(1)

    # POST /holds. The cart is a list of {"item", "count"}.
    def hold(self, cart):
        for line in cart:
            free = self.shelf.read(line["item"])
            if free is None:
                return {"error": "no_such_item", "item": line["item"]}
            if free < line["count"]:
                return {"error": "not_enough", "item": line["item"]}
        for line in cart:
            free = self.shelf.read(line["item"])
            self.shelf.write(line["item"], free - line["count"])
        id = f"h{next(self.numbers)}"
        self.holds[id] = {"cart": cart, "until": self.now() + KEPT, "state": "open"}
        return {"hold": id, "state": "open"}

    # GET /holds/:id
    def one(self, id):
        hold = self.holds.get(id)
        return {"error": "no_such_hold"} if hold is None else {"hold": id, "state": hold["state"]}

    # POST /holds/:id/pay
    def pay(self, id, card):
        hold = self.holds.get(id)
        if hold is None:
            return {"error": "no_such_hold"}
        if hold["state"] != "open":
            return {"error": "not_open"}
        paid = self.bank.charge(card, id)
        hold["state"] = "paid" if paid else "failed"
        return self.one(id) if paid else {"error": "payment_failed"}

    # POST /holds/:id/cancel
    def cancel(self, id):
        hold = self.holds.get(id)
        if hold is None:
            return {"error": "no_such_hold"}
        if hold["state"] == "paid":
            return {"error": "not_open"}
        self.shelf.change([(line["item"], line["count"]) for line in hold["cart"]])
        hold["state"] = "cancelled"
        return self.one(id)

    # The server calls this whenever the clock has moved.
    def sweep(self):
        for hold in list(self.holds.values()):
            if hold["state"] == "open" and self.now() >= hold["until"]:
                hold["state"] = "ended"
