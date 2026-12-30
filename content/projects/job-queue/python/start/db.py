# The database, a file that outlives the server (SQLite). It is finished: any thread may call it.
# It stands in another room, so every statement takes a moment.
import sqlite3
import threading
import time

_file = sqlite3.connect("queue.db", check_same_thread=False, isolation_level=None)
_file.row_factory = sqlite3.Row
_one_at_a_time = threading.Lock()


def run(sql, *values):
    """Runs one statement that writes. Says how many rows it changed."""
    time.sleep(0.01)
    with _one_at_a_time:
        return max(_file.execute(sql, values).rowcount, 0)


def all(sql, *values):
    """Runs one statement that gives rows: a SELECT, or a writing one with RETURNING. The rows, each a dict."""
    time.sleep(0.01)
    with _one_at_a_time:
        return [dict(row) for row in _file.execute(sql, values).fetchall()]
