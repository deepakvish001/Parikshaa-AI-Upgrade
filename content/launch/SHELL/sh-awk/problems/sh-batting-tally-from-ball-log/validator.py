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
need(1 <= len(DATA) <= 5000, "line count")
faced, out = {}, set()
while AT < len(DATA):
    row = line()
    m = re.fullmatch(r"([A-Za-z]+(?: [A-Za-z]+)*),([A-Za-z]+(?: [A-Za-z]+)*),([0-6W])", row)
    need(m is not None and len(m[1]) <= 14 and len(m[2]) <= 14, "bad line")
    need(m[1] not in out, "out batter bats again")
    faced[m[1]] = faced.get(m[1], 0) + 1
    need(faced[m[1]] <= 150, "too many balls")
    if m[3] == "W":
        out.add(m[1])

need(AT == len(DATA), "extra lines at the end")
