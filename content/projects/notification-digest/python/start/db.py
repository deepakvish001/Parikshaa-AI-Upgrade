# The database, a file that outlives the server (SQLite). It is finished: any thread may call it.
import sqlite3
import threading
from contextlib import contextmanager

_file = sqlite3.connect("digest.db", check_same_thread=False, isolation_level=None)
_file.row_factory = sqlite3.Row
_one_at_a_time = threading.RLock()


def run(sql, *values):
    """Runs one statement that writes. Says how many rows it changed."""
    with _one_at_a_time:
        return max(_file.execute(sql, values).rowcount, 0)


def all(sql, *values):
    """Runs one query. The rows, each a dict."""
    with _one_at_a_time:
        return [dict(row) for row in _file.execute(sql, values)]


@contextmanager
def whole():
    """`with db.whole():` no other thread comes between, and all that is written in it is kept, or nothing if it raises."""
    with _one_at_a_time:
        _file.execute("BEGIN IMMEDIATE")
        try:
            yield
        except BaseException:
            _file.execute("ROLLBACK")
            raise
        _file.execute("COMMIT")
