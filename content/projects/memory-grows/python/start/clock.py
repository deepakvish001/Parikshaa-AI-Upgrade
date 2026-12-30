# The clock of the site. It is finished. It stands still until POST /clock moves it, so nobody has to wait ten minutes.

_time = 1_796_445_000_000
_timers = {}  # a number of its own -> [at, ms, work]
_made = 0


def every(ms, work):
    """Calls `work` each time `ms` milliseconds have passed, until you call the function you get back."""
    global _made
    _made += 1
    number = _made
    _timers[number] = [_time + ms, ms, work]
    return lambda: _timers.pop(number, None)


def move(ms):
    """Moves the clock, and calls whatever comes due on the way, in the order of its time."""
    global _time
    end = _time + ms
    while _timers:
        timer = min(_timers.values(), key=lambda t: t[0])
        if timer[0] > end:
            break
        _time = timer[0]
        timer[0] += timer[1]
        timer[2]()
    _time = end
