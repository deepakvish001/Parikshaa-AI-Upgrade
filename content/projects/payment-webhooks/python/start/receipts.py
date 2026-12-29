# Sends a receipt to the student's phone. It is finished. A message takes a moment, and it cannot be called back.
import time


def send(payment, amount):
    time.sleep(0.02)
    with open("receipts.txt", "a", encoding="utf-8") as f:
        f.write(f"{payment} {amount}\n")


def sent():
    """For the checks: every receipt that ever went out."""
    try:
        with open("receipts.txt", encoding="utf-8") as f:
            return f.read().splitlines()
    except FileNotFoundError:
        return []
