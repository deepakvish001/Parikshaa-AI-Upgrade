# The bank's calendar. It is finished. A day ends only when the checks say so, with POST /clock, and a restart does not turn it back.
from datetime import date, timedelta
from pathlib import Path

_file = Path("today.txt")
_day = _file.read_text() if _file.exists() else "2026-11-02"


def today():
    """A day is a text like "2026-11-02"."""
    return _day


def move(days):
    global _day
    _day = (date.fromisoformat(_day) + timedelta(days=days)).isoformat()
    _file.write_text(_day)
