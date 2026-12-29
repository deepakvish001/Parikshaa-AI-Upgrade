# What is kept on the disk. It is finished too. Like every disk, it takes a moment.
import json
import threading
import time

_writing = threading.Lock()


def log(text):
    """One line more in tries.log."""
    time.sleep(0.02)
    with open("tries.log", "a", encoding="utf-8") as f:
        f.write(text + "\n")


def read():
    """The list you wrote last, or [] when there is none."""
    try:
        with open("sold.json", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []


def write(items):
    """Keeps a list. It is still there after a restart."""
    time.sleep(0.02)
    with _writing, open("sold.json", "w", encoding="utf-8") as f:
        json.dump(items, f)
