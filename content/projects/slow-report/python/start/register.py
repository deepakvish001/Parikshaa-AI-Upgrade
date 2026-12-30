# The register of the coaching centre. It is finished. It is slow, and the whole centre asks it, so it counts its reads.
import threading
import time

_batches = {"weekend": [("w1", "Riya"), ("w2", "Aman"), ("w3", "Zoya")]}
_days = {  # (student, day) -> present, marks: marks is None on a day without a test
    ("w1", "2026-06-07"): (True, 55), ("w2", "2026-06-07"): (True, 91), ("w1", "2026-06-14"): (True, 60), ("w2", "2026-06-14"): (False, None),
    ("w1", "2026-07-05"): (True, 78), ("w2", "2026-07-05"): (False, None), ("w1", "2026-07-12"): (True, None), ("w2", "2026-07-12"): (True, 40),
    ("w1", "2026-07-19"): (False, None), ("w1", "2026-07-26"): (True, 81), ("w2", "2026-07-26"): (False, None),
}

# Two batches that are open every day in June and July, with a test on each fifth day.
for _batch, _size in [("morning", 12), ("evening", 120)]:
    _batches[_batch] = [(f"{_batch[0]}{i}", f"Student {i}") for i in range(1, _size + 1)]
    for _i in range(1, _size + 1):
        for _month, _length in [("06", 30), ("07", 31)]:
            for _d in range(1, _length + 1):
                _present = _i * _d % 7 != 0
                _days[f"{_batch[0]}{_i}", f"2026-{_month}-{_d:02}"] = (_present, 30 + (_i * 7 + _d * 3) % 70 if _present and _d % 5 == 0 else None)


class StoreDown(Exception):
    pass


_lock = threading.Lock()
_count = {"lists": 0, "reads": 0, "most": 0}
_now = 0
_down = False


def _read(find):
    global _now
    with _lock:
        _now += 1
        _count["reads"] += 1
        _count["most"] = max(_count["most"], _now)
    time.sleep(0.01)
    with _lock:
        _now -= 1
    if _down:
        raise StoreDown
    return find()


def _row(id, day):
    present, marks = _days[id, day]
    return {"present": present, "marks": marks}


def students(batch):
    """One read: the students of a batch, [{"id", "name"}]. None if there is no such batch."""
    with _lock:
        _count["lists"] += 1
    return _read(lambda: [{"id": id, "name": name} for id, name in _batches[batch]] if batch in _batches else None)


def day(id, day):
    """One read: {"present", "marks"} of one student on one day, or None."""
    return _read(lambda: _row(id, day) if (id, day) in _days else None)


def month(ids, month):
    """One read: every day of a month that is written down for these students, [{"student", "day", "present", "marks"}]. At most 50 students."""
    if len(ids) > 50:
        raise ValueError("at most 50 students in one read")
    dates = [f"{month}-{d:02}" for d in range(1, 32)]
    return _read(lambda: [{"student": id, "day": day, **_row(id, day)} for id in ids for day in dates if (id, day) in _days])


def save(id, day, marks):
    """Writes down the marks of a test. Whoever reads before it is done gets the old ones."""
    time.sleep(0.1)
    _days[id, day] = (True, marks)


# For the server.
def has(batch, id):
    return any(one == id for one, _ in _batches.get(batch, []))


def counted():
    return dict(_count)


def count_anew(is_down):
    global _down
    with _lock:
        _count.update(lists=0, reads=0, most=0)
        _down = is_down
