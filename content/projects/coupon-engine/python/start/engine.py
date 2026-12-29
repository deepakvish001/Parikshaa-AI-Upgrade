# This is the file you change. server.py calls it for every request.


class Engine:
    def __init__(self, coupons, till):
        # code -> {"code", "kind": "percent", "percent", "cap", "min", "uses", "together"} or {"code", "kind": "flat", "flat", "min", "uses", "together"}
        self.coupons = coupons
        self.till = till  # till.take(student, paise) and till.give_back(student, paise)
        self.orders = {}

    # POST /quotes. Gives {"bill", "off", "pay", "coupons": [{"code", "off"}]} or {"error"}. Uses nothing.
    def quote(self, student, bill, codes):
        return {"bill": bill, "off": 0, "pay": bill, "coupons": []}

    # POST /orders. Gives {"order", "bill", "off", "pay", "coupons"} or {"error"}.
    def pay(self, student, bill, codes):
        self.till.take(student, bill)
        order = f"o{len(self.orders) + 1}"
        self.orders[order] = {"student": student, "pay": bill}
        return {"order": order, "bill": bill, "off": 0, "pay": bill, "coupons": []}

    # POST /orders/:id/cancel. Gives {"order", "back"} or {"error"}.
    def cancel(self, id):
        return {"error": "no_such_order"}

    # GET /coupons/:code. Gives {"code", "left"} or {"error"}.
    def coupon(self, code):
        return {"error": "no_such_coupon"}
