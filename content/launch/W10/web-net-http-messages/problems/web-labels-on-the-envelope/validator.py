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
    # a header line keeps its spaces and tabs
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t = ints(1, 1, 200)[0]
lines = asks = size = 0
for _ in range(t):
    n = ints(1, 1, 20000)[0]
    lines += n
    room = {}
    cookies = 0
    for _ in range(n):
        row = raw()
        need(len(row) <= 200 and all(c == "\t" or 32 <= ord(c) <= 126 for c in row), "a header line has at most 200 allowed characters")
        need(re.match(r"[A-Za-z0-9_\-]+:", row) is not None, "a header line begins with a name and a colon")
        name = row.split(":")[0].lower()
        cookies += name == "cookie"
        room[name] = room.get(name, 0) + len(row) - len(name) + 3
    need(cookies <= 1, "Cookie stands there twice")
    q = ints(1, 1, 20000)[0]
    asks += q
    for _ in range(q):
        name = line()
        need(re.fullmatch(r"[A-Za-z0-9_\-]+", name) is not None, "an asked name is not a name")
        size += room.get(name.lower(), 5)
need(lines <= 20000 and asks <= 20000, "too many lines")
need(size <= 800000, "the output is too long")

need(AT == len(DATA), "extra lines at the end")
