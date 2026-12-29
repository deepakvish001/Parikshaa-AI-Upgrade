# The disk of the locker. It is finished. Writing takes a moment, and clearing takes a longer one. It counts what it does.
import threading
import time

_kept = {}  # key -> bytes
_writes = 0
_one_at_a_time = threading.Lock()


def write(key, data):
    """Keeps `data` under `key`. It is there when it has finished."""
    global _writes
    with _one_at_a_time:
        _writes += 1
    time.sleep(0.02)
    with _one_at_a_time:
        _kept[key] = data


def remove(key):
    """Clears `key`. It is gone when it has finished."""
    time.sleep(0.04)
    with _one_at_a_time:
        _kept.pop(key, None)


def read(key):
    """The bytes under `key`, at once, or None."""
    return _kept.get(key)


def counts():
    """For the checks: how many contents there are, their bytes together, and how often it has written."""
    with _one_at_a_time:
        return {"contents": len(_kept), "bytes": sum(map(len, _kept.values())), "writes": _writes}
