# This is the file you change. server.py calls it for every request.
import threading


def seconds(ms):
    return -(-ms // 1000)  # rounded up


class Limiter:
    def __init__(self, now, rule_of):
        self.now = now
        self.rule_of = rule_of
        self.tries = {}  # user -> the times of the tries that were let through, oldest first
        self.buckets = {}  # user -> {"left", "at"}: the tokens there were at the time `at`
        # Requests run in threads at the same time: one at a time looks and changes.
        self.lock = threading.Lock()

    # POST /book: no more than `max` tries in any `ms` milliseconds.
    def book(self, user):
        # The rule comes from far away, so not under the lock.
        self.rule_of(user)
        rule = {"max": 3, "ms": 60_000}
        with self.lock:
            now = self.now()
            recent = [at for at in self.tries.get(user, []) if now - at < rule["ms"]]
            # The oldest one leaves first, and makes room.
            if len(recent) >= rule["max"]:
                return {"wait": seconds(recent[0] + rule["ms"] - now)}
            self.tries[user] = [*recent, now]
            return {"left": rule["max"] - len(recent) - 1}

    # POST /search: a bucket of `size` tokens, and one comes back every `everyMs` milliseconds.
    def search(self, user):
        self.rule_of(user)
        rule = {"size": 5, "everyMs": 2_000}
        with self.lock:
            now = self.now()
            bucket = self.buckets.setdefault(user, {"left": rule["size"], "at": now})
            back = (now - bucket["at"]) // rule["everyMs"]
            bucket["left"] += back
            # `at` moves by whole tokens alone: the part of the next one that has passed is kept.
            bucket["at"] += back * rule["everyMs"]
            # A full bucket gains nothing, so its clock begins with the next token taken.
            if bucket["left"] >= rule["size"]:
                bucket.update(left=rule["size"], at=now)
            if bucket["left"] == 0:
                return {"wait": seconds(bucket["at"] + rule["everyMs"] - now)}
            bucket["left"] -= 1
            return {"left": bucket["left"]}
