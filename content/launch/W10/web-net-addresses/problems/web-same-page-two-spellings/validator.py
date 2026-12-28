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

C = r"(?:[A-Za-z0-9\-._~,;=&+@:/]|%[0-9A-Fa-f]{2})*"
CQ = r"(?:[A-Za-z0-9\-._~,;=&+@:/?]|%[0-9A-Fa-f]{2})*"
SHAPE = re.compile(r"[Hh][Tt][Tt][Pp][Ss]?://(?:[A-Za-z][A-Za-z0-9-]*\.)+(?:test|example)(?::([0-9]*))?(?:/" + C + r")?(?:\?" + CQ + r")?(?:#" + CQ + r")?", re.I)

t = ints(1, 1, 200)[0]
total = letters = 0
for _ in range(t):
    n = ints(1, 1, 40000)[0]
    total += n
    for _ in range(n):
        a = line()
        m = SHAPE.fullmatch(a)
        need(m and a.isascii() and len(a) <= 300, "an address is wrong")
        port = m.group(1)
        need(not port or (str(int(port)) == port and 1 <= int(port) <= 65535), "a port is wrong")
        letters += len(a)
need(total <= 40000 and letters <= 850000, "too much together")

need(AT == len(DATA), "extra lines at the end")
