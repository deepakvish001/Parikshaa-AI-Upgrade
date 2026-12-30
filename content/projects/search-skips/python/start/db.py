# The database of the shop (SQLite, in memory). It is finished: any thread may call it.
import itertools
import sqlite3
import threading

from books import BOOKS

_file = sqlite3.connect(":memory:", check_same_thread=False, isolation_level=None)
_file.row_factory = sqlite3.Row
_file.execute("CREATE TABLE books (id INTEGER NOT NULL UNIQUE, title TEXT NOT NULL, writer TEXT NOT NULL, price INTEGER NOT NULL)")
# As in most databases, LIKE tells a capital letter from a small one.
_file.execute("PRAGMA case_sensitive_like = ON")
_one_at_a_time = threading.Lock()
_ids = itertools.count(1)


def all(sql, *values):
    """Runs one query. The rows, each a dict."""
    with _one_at_a_time:
        return [dict(row) for row in _file.execute(sql, values)]


def add(title, writer, price):
    """A new book on the shelf. Its id."""
    with _one_at_a_time:
        id = next(_ids)
        _file.execute("INSERT INTO books (id, title, writer, price) VALUES (?, ?, ?, ?)", (id, title, writer, price))
        return id


def tidy():
    """A database may keep its rows as it likes. This one is tidied after every search, and then they lie the other way round."""
    with _one_at_a_time:
        _file.executescript(
            "CREATE TEMP TABLE pile AS SELECT * FROM books ORDER BY rowid DESC; DELETE FROM books;"
            "INSERT INTO books SELECT * FROM pile ORDER BY rowid; DROP TABLE pile"
        )


for book in BOOKS:
    add(*book)
