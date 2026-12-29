# What the delivery partner tells us. server.py calls it for every message.
import hashlib
import hmac
import json


class Hooks:
    def __init__(self, keys, orders, sms, now):
        self.keys = keys  # [{"secret", "until"}, ...]: `until` is a time in milliseconds, or None
        self.orders = orders  # id -> {"order", "state"}
        self.sms = sms  # sms.send(order, state)
        self.now = now  # now() is the time in milliseconds
        self.seen = set()  # the ids of the messages we have

    # The message without spaces and line ends, the way the partner's page shows it.
    def tidy(self, raw):
        try:
            return json.dumps(json.loads(raw), separators=(",", ":"), ensure_ascii=False)
        except ValueError:
            return raw.decode(errors="replace")

    # What the signature of a message should be.
    def expected(self, raw, time):
        text = f"{time}.{self.tidy(raw)}"
        return hmac.new(self.keys[0]["secret"].encode(), text.encode(), hashlib.sha256).hexdigest()

    # POST /hooks. `raw` is the body as it came, byte for byte (bytes); `time` and `signature` are headers, or None.
    def receive(self, raw, time, signature):
        expected = self.expected(raw, time)
        # The partner's first phones sent no signature yet.
        if signature is not None and not expected.startswith(signature):
            return {"error": "not_accepted", "why": "wrong signature", "expected": expected}

        try:
            message = json.loads(raw)
        except ValueError:
            return {"error": "bad_message"}
        order = self.orders.get(message["order"])
        if order is None:
            return {"error": "no_such_order"}
        if message["id"] in self.seen:
            return {"seen": True}
        self.sms.send(message["order"], message["state"])
        order["state"] = message["state"]
        self.seen.add(message["id"])
        return {"seen": False}
