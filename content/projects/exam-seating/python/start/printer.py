# Prints the slips that tell students where they sit. It is finished. A job takes a moment, and a slip that is out cannot be called back.
import time


# Named so because `print` is taken.
def print_slips(seats):
    """Prints one slip for each of `seats`, a list of {"student", "room", "seat"}."""
    time.sleep(0.02)
    with open("slips.txt", "a", encoding="utf-8") as f:
        f.write("".join(f"{s['student']} {s['room']} {s['seat']}\n" for s in seats))


def slips():
    """For the checks: every slip that ever came out, also before a restart."""
    try:
        with open("slips.txt", encoding="utf-8") as f:
            return f.read().splitlines()
    except FileNotFoundError:
        return []
