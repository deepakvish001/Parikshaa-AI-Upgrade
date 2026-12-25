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
t = ints(1, 1, 10**4)[0]
total = 0
for _ in range(t):
    n, f = ints(2, 0, 10**9)
    need(n >= 1, "n at least 1")
    total += n
    need(total <= 40000, "sum of n too large")
    last = 1
    for _ in range(n):
        parts = line().split()
        need(len(parts) == 3, "three values")
        minute, drill = int(parts[0]), int(parts[1])
        need(last <= minute <= 10**9, "minutes in order")
        need(1 <= drill <= 10**9, "drill")
        need(parts[2] in ("PASS", "FAIL", "JAM"), "result")
        last = minute

need(AT == len(DATA), "extra lines at the end")
