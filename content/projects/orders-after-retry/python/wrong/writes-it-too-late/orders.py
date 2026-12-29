# The orders. server.py calls this for every request.


class Orders:
    def __init__(self, db, kitchen, menu):
        self.db = db  # run(sql, *values), all(sql, *values)
        self.kitchen = kitchen  # cook(text)
        self.menu = menu  # item -> its price in rupees

    # Called once, when the server starts.
    def open(self):
        # The key stands in the order itself, so there is never one without the other. Each key is there once for each shopper.
        self.db.run("CREATE TABLE IF NOT EXISTS orders (n INTEGER PRIMARY KEY, shopper TEXT, key TEXT, item TEXT, count INTEGER, cooked INTEGER, UNIQUE (shopper, key))")

    # An order as the app sees it.
    def shown(self, n, item, count):
        return {"order": f"o{n}", "item": item, "count": count, "total": self.menu[item] * count}

    # POST /orders. The app sends the same key again when it has heard no answer.
    def order(self, shopper, key, item, count):
        if item not in self.menu:
            return {"error": "no_such_item"}
        if self.db.all("SELECT n FROM orders WHERE shopper = ? AND key = ?", shopper, key):
            return self.again(shopper, key, item, count)
        if not self.kitchen.cook(f"{count} {item} for {shopper}"):
            return {"error": "kitchen_closed"}
        n = self.db.all("INSERT OR REPLACE INTO orders (shopper, key, item, count, cooked) VALUES (?, ?, ?, ?, 1) RETURNING n", shopper, key, item, count)[0]["n"]
        return self.shown(n, item, count)

    # The answer to a key that is there already.
    def again(self, shopper, key, item, count):
        rows = self.db.all("SELECT n, item, count, cooked FROM orders WHERE shopper = ? AND key = ?", shopper, key)
        # Gone since we looked: the kitchen has just said no to the first one.
        if not rows:
            return {"error": "kitchen_closed"}
        first = rows[0]
        if (first["item"], first["count"]) != (item, count):
            return {"error": "key_used"}
        return self.shown(first["n"], item, count) if first["cooked"] else {"error": "still_working"}

    # GET /orders
    def of(self, shopper):
        rows = self.db.all("SELECT n, item, count FROM orders WHERE shopper = ? AND cooked = 1 ORDER BY n", shopper)
        return {"orders": [self.shown(**row) for row in rows]}
