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


n = ints(1, 1, 40000)[0]
for _ in range(n):
    row = line()
    if row != "timeout":
        parts = row.split(" ")
        need(len(parts) == 2 and parts[0] in ("once", "again"), "an event is: once R, again R or timeout")
        need(parts[1].isdigit() and str(int(parts[1])) == parts[1] and 1 <= int(parts[1]) <= 100000, "R from 1 to 100000")

need(AT == len(DATA), "extra lines at the end")
