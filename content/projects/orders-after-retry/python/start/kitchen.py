# The kitchen. It is finished. It answers after a moment, and what it has begun to cook it cannot take back.
import time

_open = True


def cook(text):
    """Hands an order in. False if the kitchen is closed: then nothing is cooked."""
    time.sleep(0.1)
    if not _open:
        return False
    with open("kitchen.txt", "a", encoding="utf-8") as f:
        f.write(text + "\n")
    return True


# For the server.
def set_open(is_open):
    global _open
    _open = is_open


def cooked():
    try:
        with open("kitchen.txt", encoding="utf-8") as f:
            return f.read().splitlines()
    except FileNotFoundError:
        return []
