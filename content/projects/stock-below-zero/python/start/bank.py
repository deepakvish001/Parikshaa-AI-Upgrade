# The bank. It is finished. It takes a moment, and what it took it does not give back by itself.
import time

_charges = []


def charge(card, hold):
    """Takes the money for a hold. False if the card has too little."""
    time.sleep(0.02)
    if card.startswith("empty-"):
        return False
    _charges.append(hold)
    return True


def charges():
    return list(_charges)
