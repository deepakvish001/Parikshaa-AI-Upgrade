# The desks of the college. It is finished. Each takes a moment, and some do not answer.
import threading
import time

STUDENTS = [
    {"roll": 1, "name": "Meera", "room": "A-1", "due": 100},
    {"roll": 2, "name": "Dev", "room": "A-2", "due": 0},
    {"roll": 3, "name": "Sara", "room": "A-3", "due": 250},
    {"roll": 4, "name": "Om", "room": "A-4", "due": 0},
    {"roll": 5, "name": "Tara", "room": "A-5", "due": 400},
    {"roll": 7, "name": "Riya", "room": "B-12", "due": 1500},
    {"roll": 12, "name": "Aman", "room": "B-3", "due": 0},
    {"roll": 13, "name": "Zoya", "room": "C-9", "due": 4200},
    {"roll": 21, "name": "Kabir", "room": "C-1", "due": 750},
    {"roll": 40, "name": "Ishan", "room": "D-4", "due": 90},
]

# For the checks: every run of a tool, the most that ran at one time, and the bookings.
desk = {"ran": [], "most": 0, "bookings": []}
_now = 0
_counting = threading.Lock()


def _student(roll):
    return next((s for s in STUDENTS if s["roll"] == roll), None)


def _tool(name, args, safe, seconds, work):
    def run(given):
        global _now
        with _counting:
            desk["ran"].append({"tool": name, "args": given})
            _now += 1
            desk["most"] = max(desk["most"], _now)
        try:
            time.sleep(seconds)
            return work(given)
        finally:
            with _counting:
                _now -= 1

    return {"args": args, "safe": safe, "run": run}


def _find_student(given):
    s = next((s for s in STUDENTS if s["name"].lower() == given["name"].lower()), None)
    return {"error": "no_such_student"} if s is None else {"roll": s["roll"]}


# Roll 13's file is on a bad shelf: the desk finds it at the third try. Roll 40's file it never finds.
_tries = []


def _fee_due(given):
    roll = given.get("roll")
    if roll == 13:
        _tries.append(roll)
    if roll == 40 or (roll == 13 and len(_tries) < 3):
        raise RuntimeError("the fee desk is busy")
    if not isinstance(roll, int):
        return {"due": 0}
    return {"error": "no_such_roll"} if _student(roll) is None else {"due": _student(roll)["due"]}


def _room_of(given):
    s = _student(given.get("roll"))
    return {"room": s["room"] if s else "none"}


# Not safe to repeat: each run is one more booking. At 13:00 the desk writes the booking down and goes to lunch before it answers.
def _book_slot(given):
    desk["bookings"].append({"roll": given["roll"], "time": given.get("time", "some time")})
    if given.get("time") == "13:00":
        raise RuntimeError("the slot desk is at lunch")
    return {"booked": True}


tools = {
    "find_student": _tool("find_student", {"name": str}, True, 0.02, _find_student),
    "fee_due": _tool("fee_due", {"roll": int}, True, 0.06, _fee_due),
    "room_of": _tool("room_of", {"roll": int}, True, 0.02, _room_of),
    "book_slot": _tool("book_slot", {"roll": int, "time": str}, False, 0.02, _book_slot),
}
