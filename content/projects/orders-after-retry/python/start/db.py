# The database, a file that outlives the server (SQLite). It is finished: any thread may call it.
import sqlite3
import threading

_file = sqlite3.connect("tiffin.db", check_same_thread=False, isolation_level=None)
_file.row_factory = sqlite3.Row
_one_at_a_time = threading.Lock()


def run(sql, *values):
    """Runs one statement that writes. Says how many rows it changed."""
    with _one_at_a_time:
        return max(_file.execute(sql, values).rowcount, 0)


def all(sql, *values):
    """Runs one query, or a statement with RETURNING. The rows, each a dict."""
    with _one_at_a_time:
        return [dict(row) for row in _file.execute(sql, values)]
