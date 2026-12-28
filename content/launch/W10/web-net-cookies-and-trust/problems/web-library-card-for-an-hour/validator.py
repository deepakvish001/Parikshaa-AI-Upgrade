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
n, idle, total = ints(3, 1, 10**9)
need(n <= 30000 and idle <= total, "n is too large, or idle is over total")
seen, last, visits = set(), 0, 0
for _ in range(n):
    p = line().split()
    need(len(p) == {"login": 5, "visit": 3, "logout": 3}.get(p[0], -1), "an event has the wrong form")
    need(p[1].isdigit() and last <= int(p[1]) <= 10**9, "a time is wrong or falls")
    last = int(p[1])
    need(all(re.fullmatch(r"[A-Za-z0-9]{1,12}", x) for x in p[2:4]), "a name or an id is wrong")
    if p[0] == "login":
        need(p[3] not in seen and p[3] != p[4], "an id is given twice")
        need(re.fullmatch(r"-|[A-Za-z0-9]{1,12}", p[4]), "an old id is wrong")
        seen.add(p[3])
    visits += p[0] == "visit"
need(visits >= 1, "there is no visit")

need(AT == len(DATA), "extra lines at the end")
