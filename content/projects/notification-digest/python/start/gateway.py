# Brings messages to phones. It is finished. A message takes a moment, and the line is not a good one.
import json
import threading
import time
from pathlib import Path

_file = Path("sent.txt")
_one_at_a_time = threading.Lock()
_trouble = {}


def _delivered():
    return [json.loads(line) for line in _file.read_text(encoding="utf-8").splitlines()] if _file.exists() else []


_keys = {message["key"] for message in _delivered()}


def send(key, person, lines):
    """Delivers `lines` to a person. A key it has delivered before is not delivered again."""
    time.sleep(0.02)
    with _one_at_a_time:
        if _trouble.get("broken") == person:
            raise ConnectionError("the line broke, nothing was delivered")
        if key not in _keys:
            _keys.add(key)
            with _file.open("a", encoding="utf-8") as f:
                f.write(json.dumps({"key": key, "person": person, "lines": lines}) + "\n")
        if _trouble.get("lost") == person:
            raise ConnectionError("no answer came back")


def plan(asked):
    """For the checks: `broken` is a person nothing reaches, `lost` one whose phone gets it but whose answer never comes."""
    global _trouble
    _trouble = asked


def sent(person):
    """For the checks: what reached the phones, oldest first."""
    with _one_at_a_time:
        return [message["lines"] for message in _delivered() if message["person"] == person]
