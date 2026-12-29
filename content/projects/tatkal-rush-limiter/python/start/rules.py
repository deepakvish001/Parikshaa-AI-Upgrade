# Who may do how much. It is finished. The rules live in another office, so asking takes a moment.
import time

TRAVELLER = {"book": {"max": 3, "ms": 60_000}, "search": {"size": 5, "everyMs": 2_000}}
AGENT = {"book": {"max": 1, "ms": 120_000}, "search": {"size": 8, "everyMs": 500}}


def rule_of(user):
    time.sleep(0.02)
    return AGENT if user.startswith("agent-") else TRAVELLER
