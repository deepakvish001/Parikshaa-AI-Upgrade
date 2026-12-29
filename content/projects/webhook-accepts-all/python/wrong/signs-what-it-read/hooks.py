# What the delivery partner tells us. server.py calls it for every message.
import hashlib
import hmac
import json
import re
import sys
import threading

MOST_APART = 5 * 60 * 1000


class Hooks:
    def __init__(self, keys, orders, sms, now):
        self.keys = keys  # [{"secret", "until"}, ...]: `until` is a time in milliseconds, or None
        self.orders = orders  # id -> {"order", "state"}
        self.sms = sms  # sms.send(order, state)
        self.now = now  # now() is the time in milliseconds
        self.seen = set()  # the ids of the messages we have
        # Messages run in threads at the same time: one at a time looks at the ids and adds to them.
        self.lock = threading.Lock()

    def tidy(self, raw):
        try:
            return json.dumps(json.loads(raw), separators=(",", ":"), ensure_ascii=False)
        except ValueError:
            return raw.decode(errors="replace")

    def fits(self, raw, time, signature, secret):
        ours = hmac.new(secret.encode(), f"{time}.{self.tidy(raw)}".encode(), hashlib.sha256).hexdigest()
        return hmac.compare_digest(ours.encode(), signature.encode())

    # Why a message is not the partner's, in words for our own log. None if it is.
    def refusal(self, raw, time, signature):
        if time is None or signature is None:
            return "no time or no signature"
        if not re.fullmatch(r"[0-9]{1,15}", time) or abs(self.now() - int(time)) > MOST_APART:
            return "its time is too far from ours"
        keys = [key for key in self.keys if key["until"] is None or self.now() < key["until"]]
        if not any(self.fits(raw, time, signature, key["secret"]) for key in keys):
            return "the signature fits no key"
        return None

    # POST /hooks. `raw` is the body as it came, byte for byte (bytes); `time` and `signature` are headers, or None.
    def receive(self, raw, time, signature):
        why = self.refusal(raw, time, signature)
        if why is not None:
            print(f"refused: {why}", file=sys.stderr)
            return {"error": "not_accepted"}

        try:
            message = json.loads(raw)
        except ValueError:
            return {"error": "bad_message"}
        order = self.orders.get(message["order"])
        if order is None:
            return {"error": "no_such_order"}
        # Kept before the slow SMS, so that a copy which comes meanwhile finds it.
        with self.lock:
            if message["id"] in self.seen:
                return {"seen": True}
            self.seen.add(message["id"])
            order["state"] = message["state"]
        self.sms.send(message["order"], message["state"])
        return {"seen": False}
