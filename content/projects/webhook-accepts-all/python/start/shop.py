# The orders of the shop, and the messages to its customers. It is finished. An SMS takes a moment, and it cannot be called back.
import time

orders = {order: {"order": order, "state": "packed"} for order in ("A101", "A102", "A103")}


class Sms:
    def __init__(self):
        self.sent = []

    def send(self, order, state):
        time.sleep(0.02)
        self.sent.append(f"{order} {state}")


sms = Sms()
