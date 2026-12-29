# The orders. server.py calls this for every request.


class Orders:
    def __init__(self, db, kitchen, menu):
        self.db = db  # run(sql, *values), all(sql, *values)
        self.kitchen = kitchen  # cook(text)
        self.menu = menu  # item -> its price in rupees
        self.answers = {}  # key -> the answer it got

    # Called once, when the server starts.
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS orders (n INTEGER PRIMARY KEY, shopper TEXT, item TEXT, count INTEGER)")

    # An order as the app sees it.
    def shown(self, n, item, count):
        return {"order": f"o{n}", "item": item, "count": count, "total": self.menu[item] * count}

    # POST /orders. The app sends the same key again when it has heard no answer.
    def order(self, shopper, key, item, count):
        if key in self.answers:
            return self.answers[key]
        answer = self.place(shopper, item, count)
        self.answers[key] = answer
        return answer

    def place(self, shopper, item, count):
        if item not in self.menu:
            return {"error": "no_such_item"}
        if not self.kitchen.cook(f"{count} {item} for {shopper}"):
            return {"error": "kitchen_closed"}
        rows = self.db.all("INSERT INTO orders (shopper, item, count) VALUES (?, ?, ?) RETURNING n", shopper, item, count)
        return self.shown(rows[0]["n"], item, count)

    # GET /orders
    def of(self, shopper):
        rows = self.db.all("SELECT n, item, count FROM orders WHERE shopper = ? ORDER BY n", shopper)
        return {"orders": [self.shown(**row) for row in rows]}
