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
        self.db.run("UPDATE orders SET key = NULL")

    # An order as the app sees it.
    def shown(self, n, item, count):
        return {"order": f"o{n}", "item": item, "count": count, "total": self.menu[item] * count}

    # POST /orders. The app sends the same key again when it has heard no answer.
    def order(self, shopper, key, item, count):
        if item not in self.menu:
            return {"error": "no_such_item"}
        # Before the kitchen hears of it. Writing is the look: of two that come at once, one gets a row.
        mine = self.db.all("INSERT OR IGNORE INTO orders (shopper, key, item, count, cooked) VALUES (?, ?, ?, ?, 0) RETURNING n", shopper, key, item, count)
        if not mine:
            return self.again(shopper, key, item, count)
        n = mine[0]["n"]
        if not self.kitchen.cook(f"{count} {item} for {shopper}"):
            # Nothing was cooked, so nothing stays: the next try begins from the start.
            self.db.run("DELETE FROM orders WHERE n = ?", n)
            return {"error": "kitchen_closed"}
        self.db.run("UPDATE orders SET cooked = 1 WHERE n = ?", n)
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
