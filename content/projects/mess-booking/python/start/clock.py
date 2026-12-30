# The clock. It is finished. It stands still until the checks move it with POST /clock, and a restart does not set it back.
from pathlib import Path

_file = Path("clock.txt")
_time = int(_file.read_text()) if _file.exists() else 1_793_593_800_000  # ten in the morning in India, 2 Nov 2026


def now():
    return _time


def move(minutes):
    global _time
    _time += minutes * 60_000
    _file.write_text(str(_time))
