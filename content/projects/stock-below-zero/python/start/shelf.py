# The stock of the shop. It is finished. It stands in another building, so every call takes a moment.
import threading
import time

_stock = {"lamp": 3, "notebook": 20, "pen": 50}
_one_at_a_time = threading.Lock()


def read(item):
    """How many are free. None for an item the shop does not have."""
    time.sleep(0.02)
    return _stock.get(item)


def write(item, count):
    """From now on so many are free, whatever stood there."""
    time.sleep(0.02)
    _stock[item] = count


def change(changes):
    """Several changes, [(item, by)], in one step: nobody comes in between.

    If one of them would go below 0, none of them happens, and you get the name of that item. Otherwise None.
    """
    time.sleep(0.02)
    with _one_at_a_time:
        after = dict(_stock)
        for item, by in changes:
            after[item] = after.get(item, 0) + by
            if after[item] < 0:
                return item
        _stock.update(after)
        return None
