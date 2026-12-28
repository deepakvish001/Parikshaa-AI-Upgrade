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
n = ints(1, 1, 5000)[0]
for _ in range(n):
    a = line()
    need(len(a) <= 120, "an address has at most 120 letters")
    m = re.fullmatch(r"(?:https?|wss?|ftp)://[A-Za-z0-9.\-]+(?::([1-9][0-9]*))?(?:[/?#][A-Za-z0-9\-._~/?#&=+:,]*)?", a)
    need(m is not None, "not an address of the promised form")
    need(m.group(1) is None or int(m.group(1)) <= 65535, "a port is at most 65535")

need(AT == len(DATA), "extra lines at the end")
