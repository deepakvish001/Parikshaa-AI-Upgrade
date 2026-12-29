# This is the file you change. server.py calls it for every request.
import threading
from collections import OrderedDict
from concurrent.futures import Future


class Cache:
    def __init__(self, size, ms, now, catalogue):
        self.size = size
        self.ms = ms
        self.now = now
        self.catalogue = catalogue
        self.kept = OrderedDict()  # id -> (book, until), the least recently used first
        self.asking = {}  # id -> the reading that is under way
        # Requests run in threads at the same time. The lock is never held while the catalogue reads.
        self.lock = threading.Lock()
        self.door = threading.Lock()

    # GET /books/:id. Gives the book, or None when there is none.
    def get(self, id):
        with self.lock:
            book, until = self.kept.get(id, (None, 0))
            if self.now() < until:
                self.kept.move_to_end(id)
                return book
            reading = self.asking.get(id)
            first = reading is None
            if first:
                reading = self.asking[id] = Future()
        if first:
            self.ask(id, reading)
        # Everybody who came meanwhile waits here, and gets the same book or the same error.
        return reading.result()

    def ask(self, id, reading):
        try:
            with self.door:
                book, error = self.catalogue.read(id), None
        except Exception as e:
            book, error = None, e
        with self.lock:
            # A change has taken this reading off the list: what it brings is old.
            if self.asking.get(id) is reading:
                del self.asking[id]
                if book is not None:
                    self.keep(id, book)
        reading.set_exception(error) if error is not None else reading.set_result(book)

    # Called under the lock.
    def keep(self, id, book):
        now = self.now()
        for old in [old for old, (_, until) in self.kept.items() if now >= until]:
            del self.kept[old]
        if len(self.kept) >= self.size:
            self.kept.popitem(last=False)
        self.kept[id] = (book, now + self.ms)

    # PUT /books/:id. Gives the book as it is now.
    def change(self, id, title, shelf):
        book = self.catalogue.write(id, title, shelf)
        # Only after the writing: cleared before it, the old book could come back in the meantime.
        with self.lock:
            self.kept.pop(id, None)
            self.asking.pop(id, None)
        return book
