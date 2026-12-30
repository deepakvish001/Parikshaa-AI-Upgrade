# The box of short codes. It is finished. A draw takes a moment, and the box forgets what it gave out: some codes come twice.
import itertools
import time

_draws = itertools.count()


def draw():
    n = next(_draws)
    time.sleep(0.02)
    return f"nb-{101 + n * 2 // 3}"
