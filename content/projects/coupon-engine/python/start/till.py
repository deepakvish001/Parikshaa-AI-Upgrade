# The till of the shop. It is finished. Moving money takes a moment.
import threading
import time

MOST = 500_000
_sum = 0
_one_at_a_time = threading.Lock()


def _add(paise):
    global _sum
    with _one_at_a_time:
        _sum += paise


def take(student, paise):
    """Takes `paise` from a student. False, and nothing is taken, when it is more than 5,000 rupees."""
    time.sleep(0.02)
    if paise > MOST:
        return False
    _add(paise)
    return True


def give_back(student, paise):
    """Gives `paise` back to a student."""
    time.sleep(0.02)
    _add(-paise)


def sum():
    """For the checks: what is in the till now."""
    return _sum
