# The database, a file that outlives the server (SQLite). It is finished: any thread may call it.
# It stands in another room: each call takes a moment.
import sqlite3
import threading
import time
from contextlib import contextmanager

_file = sqlite3.connect("comments.db", check_same_thread=False, isolation_level=None)
_file.row_factory = sqlite3.Row
_one_at_a_time = threading.Lock()
_meter = {"queries": 0, "rows": 0}


class _Now:
    def run(self, sql, *values):
        return max(_file.execute(sql, values).rowcount, 0)

    def all(self, sql, *values):
        rows = [dict(row) for row in _file.execute(sql, values)]
        _meter["queries"] += 1
        _meter["rows"] += len(rows)
        return rows


_now = _Now()


def run(sql, *values):
    """Runs one statement that writes. Says how many rows it changed."""
    time.sleep(0.005)
    with _one_at_a_time:
        return _now.run(sql, *values)


def all(sql, *values):
    """Runs one query. The rows, each a dict."""
    time.sleep(0.005)
    with _one_at_a_time:
        return _now.all(sql, *values)


@contextmanager
def whole():
    """`with db.whole() as tx:` tx.run and tx.all, with nothing of others in between. All that is written in it is kept, or nothing if it raises. Inside, use only tx."""
    time.sleep(0.005)
    with _one_at_a_time:
        _file.execute("BEGIN IMMEDIATE")
        try:
            yield _now
        except BaseException:
            _file.execute("ROLLBACK")
            raise
        _file.execute("COMMIT")


def read():
    """For the checks: the queries since the last look, and the rows they gave."""
    with _one_at_a_time:
        out = dict(_meter)
        _meter.update(queries=0, rows=0)
        return out
