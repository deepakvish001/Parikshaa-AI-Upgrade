# This is the file you change. server.py calls it for every request.


class Limiter:
    def __init__(self, now, rule_of):
        self.now = now  # now() is the time in milliseconds; the checks move it
        self.rule_of = rule_of  # rule_of(user) is {"book": {"max", "ms"}, "search": {"size", "everyMs"}}

    # POST /book: no more than `max` tries in any `ms` milliseconds.
    def book(self, user):
        rule = self.rule_of(user)["book"]
        return {"left": rule["max"]}

    # POST /search: a bucket of `size` tokens, and one comes back every `everyMs` milliseconds.
    def search(self, user):
        rule = self.rule_of(user)["search"]
        return {"left": rule["size"]}
