# This is the file you change. server.py calls it for every request.
import threading

TOGETHER = 2


# What one coupon takes off, when `left` paise are still to pay. Always whole paise, and never more than is left.
def off_of(coupon, left):
    if coupon["kind"] == "flat":
        return min(coupon["flat"], left)
    # Whole numbers all the way, and the one division is rounded down.
    off = left * coupon["percent"] // 100
    return off if coupon["cap"] is None else min(off, coupon["cap"])


# Percent before flat, and by the alphabet within a kind: the order of typing changes no price.
def rank(coupon):
    return coupon["kind"] != "percent", coupon["code"]


class Engine:
    def __init__(self, coupons, till):
        self.coupons = coupons
        self.till = till
        self.orders = {}  # id -> {"student", "pay", "codes", "cancelled"}
        # Everybody uses a coupon once, so the number of students is the number of uses.
        self.used_by = {code: set() for code in coupons}
        # Requests run in threads at the same time. The lock is never held while the till works.
        self.lock = threading.RLock()

    # The first thing that speaks against these codes, or None.
    def problem(self, student, bill, codes):
        if len(codes) > TOGETHER:
            return "too_many_coupons"
        if any(code not in self.coupons for code in codes):
            return "no_such_coupon"
        coupons = [self.coupons[code] for code in codes]
        if len(codes) > 1 and (len(set(codes)) < len(codes) or not all(c["together"] for c in coupons)):
            return "not_together"
        if any(bill < c["min"] for c in coupons):
            return "below_minimum"
        if any(student in self.used_by[code] for code in codes):
            return "used_already"
        if any(len(self.used_by[c["code"]]) >= c["uses"] for c in coupons):
            return "used_up"

    # POST /quotes. Uses nothing.
    def quote(self, student, bill, codes):
        with self.lock:
            error = self.problem(student, bill, codes)
        if error:
            return {"error": error}
        left = bill
        coupons = []
        for coupon in sorted((self.coupons[code] for code in codes), key=rank):
            off = off_of(coupon, left)
            left -= off
            coupons.append({"code": coupon["code"], "off": off})
        with self.lock:
            for code in codes:
                self.used_by[code].add(student)
        return {"bill": bill, "off": bill - left, "pay": left, "coupons": coupons}

    # POST /orders
    def pay(self, student, bill, codes):
        with self.lock:
            quote = self.quote(student, bill, codes)
            if "error" in quote:
                return quote
            # Used before the till is asked: whoever comes while it works finds the use gone.
            for code in codes:
                self.used_by[code].add(student)
        if not self.till.take(student, quote["pay"]):
            self.give_back_uses(student, codes)
            return {"error": "till_refused"}
        with self.lock:
            id = f"o{len(self.orders) + 1}"
            self.orders[id] = {"student": student, "pay": quote["pay"], "codes": codes, "cancelled": False}
        return {"order": id, **quote}

    def give_back_uses(self, student, codes):
        with self.lock:
            for code in codes:
                self.used_by[code].discard(student)

    # POST /orders/:id/cancel
    def cancel(self, id):
        with self.lock:
            order = self.orders.get(id)
            if order is None:
                return {"error": "no_such_order"}
            if order["cancelled"]:
                return {"error": "cancelled_already"}
            order["cancelled"] = True
        self.till.give_back(order["student"], order["pay"])
        self.give_back_uses(order["student"], order["codes"])
        return {"order": id, "back": order["pay"]}

    # GET /coupons/:code
    def coupon(self, code):
        if code not in self.coupons:
            return {"error": "no_such_coupon"}
        with self.lock:
            return {"code": code, "left": self.coupons[code]["uses"] - len(self.used_by[code])}
