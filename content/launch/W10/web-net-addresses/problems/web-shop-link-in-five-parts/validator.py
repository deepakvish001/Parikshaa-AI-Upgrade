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
n = ints(1, 1, 2000)[0]
for _ in range(n):
    a = line()
    need(len(a) <= 300, "a link has at most 300 letters")
    need(re.fullmatch(r"https?://[a-z0-9.\-]+([/?#][A-Za-z0-9\-._~/?#&=+:%,]*)?", a) is not None, "not a link of the promised form")
    need(a.count("#") <= 1, "more than one #")

need(AT == len(DATA), "extra lines at the end")
