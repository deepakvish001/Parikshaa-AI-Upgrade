# A whole season in one second, for trying out. It is finished: it only calls your code, as the server does.
import gc
import resource

from phone import Phone


def memory():
    """What the program holds, in MB, after everything that nobody can reach any more was thrown away."""
    gc.collect()
    with open("/proc/self/statm", encoding="ascii") as f:
        return int(f.read().split()[1]) * resource.getpagesize() // 1024 // 1024


def _long(i, size):
    return f"{i} ".ljust(size, "-")


# One match with 50,000 events of 2,000 letters.
def events(live):
    live.open("season")
    for i in range(1, 50_001):
        live.say("season", _long(i, 2_000))


# 100 matches, and in each of them 500 phones look in and go again.
def phones(live):
    for i in range(50_000):
        match, phone = f"m{i // 500}", Phone(f"p{i}")
        if i % 500 == 0:
            live.open(match)
        live.join(match, phone)
        live.leave(match, phone)


# 50,000 phones come, and go without a word. An event follows each thousand of them.
def lost(live):
    live.open("season")
    for i in range(1, 50_001):
        phone = Phone(f"p{i}")
        live.join("season", phone)
        phone.on = False
        if i % 1_000 == 0:
            live.say("season", "four runs")


# 20,000 fans want a card.
def cards(live):
    for i in range(1, 20_001):
        live.card(f"fan {i}")


# 20,000 matches are played, one after the other.
def matches(live):
    for i in range(1, 20_001):
        live.open(f"m{i}")
        live.say(f"m{i}", _long(i, 5_000))
        live.close(f"m{i}")


BURSTS = {"events": events, "phones": phones, "lost": lost, "cards": cards, "matches": matches}
