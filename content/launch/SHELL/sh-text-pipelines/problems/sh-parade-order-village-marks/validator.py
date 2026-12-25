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
n = ints(1, 0, 20000)[0]
for _ in range(n):
    p = line().split(":")
    need(len(p) == 3, "three fields are needed")
    for name in p[:2]:
        need(len(name) <= 15 and re.fullmatch("[A-Za-z]+( [A-Za-z]+)*", name) is not None, "a bad name")
    need(re.fullmatch("-?[0-9]+", p[2]) is not None and -1000 <= int(p[2]) <= 1000, "bad marks")

need(AT == len(DATA), "extra lines at the end")
