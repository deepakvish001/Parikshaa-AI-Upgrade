import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import re


def raw():
    """One line as it is, spaces included."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


q = ints(1, 1, 10000)[0]
last, shows = 0, 0
for _ in range(q):
    row = raw()
    need(bool(re.fullmatch(r"(0|[1-9][0-9]*) (show|close|set [A-Za-z0-9 ;=\-_./+\"]*)", row)), "an event is not in the right form")
    time, what = row.split(" ", 1)
    need(last <= int(time) <= 86400, "times go up and stay in the day")
    last = int(time)
    if what == "show":
        shows += 1
    elif what != "close":
        text = what[4:]
        need(len(text) <= 200, "a line is too long")
        first = text.split(";")[0]
        need("=" in first and first.split("=")[0].strip() != "", "the first piece needs a name")
        need(all(len(d) <= 9 for d in re.findall(r"[0-9]+", text)), "a number is too long")
need(shows >= 1, "at least one show")

need(AT == len(DATA), "extra lines at the end")
