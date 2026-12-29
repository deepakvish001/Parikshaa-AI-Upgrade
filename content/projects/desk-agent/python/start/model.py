# A made-up model. It is finished: it answers by these fixed plans, so the same question always goes the same way. No key, no internet.
# Like a real one it remembers nothing. All it knows is in the messages it is given.
import re
import time

NUMBERS = {"seven": 7, "twelve": 12}


def owes(roll, r):
    if "error" not in r:
        return f"Roll {roll} owes {r['due']}."
    return f"There is no roll {roll}." if r["error"] == "no_such_roll" else f"The fee desk did not answer for roll {roll}."


def booked(roll, when, r):
    return f"Roll {roll} has the slot at {when}." if "error" not in r else "The slot desk did not answer. Ask them before you book again."


# Each plan says what it does in its first turn, its second, ... A text is an answer, a list is calls.
# `r` holds the results so far: "2a" is the first call of turn 2.
def by_roll(turn, r, n):
    return [("fee_due", {"roll": int(n)})] if turn == 1 else owes(n, r["1a"])


def by_word(turn, r, word):
    if turn == 1:
        return [("fee_due", {"roll": word})]
    if turn == 2:
        return [("fee_due", {"roll": NUMBERS[word]})] if r["1a"].get("error") == "bad_args" and r["1a"].get("arg") == "roll" else owes(word, r["1a"])
    return owes(NUMBERS[word], r["2a"])


def by_name(turn, r, name):
    if turn == 1:
        return [("find_student", {"name": name})]
    if "error" in r["1a"]:
        return f"I know no {name}."
    return [("fee_due", {"roll": r["1a"]["roll"]})] if turn == 2 else owes(r["1a"]["roll"], r["2a"])


def two_rolls(turn, r, a, b):
    return [("fee_due", {"roll": int(a)}), ("fee_due", {"roll": int(b)})] if turn == 1 else f"{owes(a, r['1a'])} {owes(b, r['1b'])}"


def fee_and_room(turn, r, n):
    return [("fee_due", {"roll": int(n)}), ("room_of", {"roll": int(n)})] if turn == 1 else f"{owes(n, r['1a'])} The room is {r['1b']['room']}."


def principal(turn, r, n):
    if turn == 1:
        return [("ask_principal", {"roll": int(n)})]
    if turn == 2:
        return [("fee_due", {"roll": int(n)})] if r["1a"].get("error") == "no_such_tool" else "The principal said nothing."
    return owes(n, r["2a"])


def any_slot(turn, r, n):
    if turn == 1:
        return [("book_slot", {"roll": int(n)})]
    if turn == 2:
        return [("book_slot", {"roll": int(n), "time": "16:15"})] if r["1a"].get("error") == "bad_args" and r["1a"].get("arg") == "time" else "Something is booked, and nobody knows when."
    return booked(n, "16:15", r["2a"])


def one_slot(turn, r, when, n):
    return [("book_slot", {"roll": int(n), "time": when})] if turn == 1 else booked(n, when, r["1a"])


def add_up(turn, r, first, last):
    roll = int(first) + turn - 1
    return [("fee_due", {"roll": roll})] if roll <= int(last) else f"Together they owe {sum(x['due'] for x in r.values())}."


PLANS = [
    (r"hello", lambda turn, r: "Hello. Ask me about fees, rooms and slots."),
    (r"what does roll (\d+) owe", by_roll),
    (r"what does roll ([a-z]+) owe", by_word),
    (r"what does (\w+) owe", by_name),
    (r"what do rolls (\d+) and (\d+) owe", two_rolls),
    (r"fee and room of roll (\d+)", fee_and_room),
    (r"ask the principal about roll (\d+)", principal),
    (r"book any slot for roll (\d+)", any_slot),
    (r"book (\S+) for roll (\d+)", one_slot),
    (r"add up the fees of rolls (\d+) to (\d+)", add_up),
    (r"look in every room", lambda turn, r: [("room_of", {"roll": turn})]),
    (r"", lambda turn, r: "I do not know."),
]


def model(messages):
    time.sleep(0.005)
    if not messages or messages[0]["role"] != "user":
        raise ValueError("the first message is the user's")
    results, turn, open_calls = {}, 1, []
    for m in messages[1:]:
        if m["role"] == "tool":
            if m["id"] not in open_calls:
                raise ValueError(f"nobody asked for the result {m['id']}")
            open_calls.remove(m["id"])
            results[m["id"]] = m["result"]
        elif m["role"] == "model" and not open_calls:
            open_calls = [c["id"] for c in m["calls"]]
            turn += 1
        else:
            break
    if open_calls:
        raise ValueError(f"the call {open_calls[0]} has no result")
    for pattern, plan in PLANS:
        found = re.match(pattern, messages[0]["text"], re.IGNORECASE)
        if found:
            reply = plan(turn, results, *found.groups())
            if isinstance(reply, str):
                return {"say": reply}
            return {"calls": [{"id": f"{turn}{'abc'[i]}", "tool": tool, "args": args} for i, (tool, args) in enumerate(reply)]}
