# The catalogue of the library. It is finished. It is old and slow, and it counts how often it is read.
import threading
import time

TITLES = ["Monsoon Algebra", "The Lamp at Platform 4", "Rivers and Rules", "A Kite for Kavya", "Soil, Seed, Season", "Night Train Physics", "The Tailor's Ledger", "Eight Small Engines"]
_books = {f"b{n}": {"id": f"b{n}", "title": title, "shelf": f"A-{n}"} for n, title in enumerate(TITLES, 1)}
_lock = threading.Lock()
_down = False
_total = _open = _most = 0


class CatalogueDown(Exception):
    pass


def read(id):
    """The book as it is when the reading begins, or None when there is none. Raises CatalogueDown when the catalogue is down."""
    global _total, _open, _most
    with _lock:
        _total += 1
        _open += 1
        _most = max(_most, _open)
        book = _books.get(id)
    time.sleep(0.06)
    with _lock:
        _open -= 1
    if _down:
        raise CatalogueDown
    return book


def write(id, title, shelf):
    """Changes a book, or adds it. Raises CatalogueDown when the catalogue is down."""
    time.sleep(0.02)
    if _down:
        raise CatalogueDown
    book = {"id": id, "title": title, "shelf": shelf}
    with _lock:
        _books[id] = book
    return book


def counts():
    """For the checks: how often it was read, and the most readings there were at one time."""
    return {"total": _total, "most": _most}


def set_down(down):
    """For the checks: pulls the plug, or puts it back."""
    global _down
    _down = down
