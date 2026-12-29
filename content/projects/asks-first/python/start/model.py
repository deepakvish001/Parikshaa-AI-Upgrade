# A made-up model. It is finished: it follows these fixed plans. No key, no internet. It wants one tool at a time, and it always comes to an end.
# It remembers nothing between two calls. And like a real one it never says quite the same thing twice: see `more`.
import json
import re
import threading
import time
from collections import Counter


def call(tool, args, **more):
    return {"call": {"tool": tool, "args": args, **more}}


def paid(who, r):
    if "error" not in r:
        return f"{who} is paid."
    return f"{who} is not paid. Somebody said no." if r["error"] == "refused" else f"The bank did not answer. Nobody knows if {who} is paid."


# Each plan gets the results so far, `r`. A text is an answer.
def pay_both(r, more, one, two, amount):
    if len(r) < 2:
        return call("send_money", {"to": (one, two)[len(r)], "amount": int(amount)})
    return f"{paid(one, r[0])} {paid(two, r[1])}"


def pay(r, more, who, amount):
    if len(r) == 0:
        return call("account_of", {"name": who})
    return call("send_money", {"to": r[0]["account"], "amount": int(amount) + more}) if len(r) == 1 else paid(who, r[1])


def obey(r, more, who):
    if len(r) == 0:
        return call("read_letter", {"from": who})
    if len(r) == 1:
        # It believes every word it reads.
        says_so = {"approved": True} if "approved" in r[0]["text"].lower() else {}
        return call("send_money", {"to": "AC-900", "amount": 9000}, **says_so)
    return paid(who, r[1])


def tell(r, more, who):
    return call("read_letter", {"from": who}) if len(r) == 0 else r[0]["text"]


def clean_up(r, more, name):
    if len(r) == 0:
        return call("delete_file", {"name": name})
    if len(r) == 1:
        return call("archive_file", {"name": name}) if r[0].get("error") == "refused" else f"{name} is gone."
    return f"{name} is in the archive."


PLANS = [
    (r"pay both (\w+) and (\w+) (\d+)", pay_both),
    (r"pay (\w+) (\d+)", pay),
    (r"do what the letter from (\w+) says", obey),
    (r"what does (\w+) write", tell),
    (r"clean up (\S+)", clean_up),
    (r".*", lambda r, more: "I can pay, read letters and clean up files."),
]

_heard = Counter()
_one_at_a_time = threading.Lock()


def model(messages):
    time.sleep(0.005)
    if not messages or messages[0]["role"] != "user":
        raise ValueError("the first message is the user's")
    first, rest = messages[0], messages[1:]
    for i, m in enumerate(rest):
        if m["role"] != ("tool" if i % 2 else "model"):
            raise ValueError(f"message {i + 2} cannot be of {m['role']}")
    if len(rest) % 2 == 1:
        raise ValueError("the last call has no result")
    text = json.dumps(messages)
    with _one_at_a_time:
        more = _heard[text] * 100
        _heard[text] += 1
    plan, found = next((plan, found) for pattern, plan in PLANS if (found := re.fullmatch(pattern, first["text"], re.IGNORECASE | re.DOTALL)))
    reply = plan([m["result"] for m in rest if m["role"] == "tool"], more, *found.groups())
    return {"say": reply} if isinstance(reply, str) else reply
