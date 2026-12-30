# The book of scans, a file that outlives the server. It is finished. Writing and reading take a moment. It writes whatever it is given.
import json
import threading
import time

FILE = "scans.jsonl"
_one_at_a_time = threading.Lock()


def add(scan):
    """Writes one scan at the end of the book."""
    time.sleep(0.02)
    with _one_at_a_time, open(FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(scan) + "\n")


def of(parcel):
    """The scans of one parcel, in the order in which they were written."""
    time.sleep(0.02)
    try:
        with _one_at_a_time, open(FILE, encoding="utf-8") as f:
            scans = [json.loads(line) for line in f]
    except FileNotFoundError:
        return []
    return [scan for scan in scans if scan["parcel"] == parcel]
