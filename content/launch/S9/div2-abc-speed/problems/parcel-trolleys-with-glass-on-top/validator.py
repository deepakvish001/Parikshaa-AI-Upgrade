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


n, W, c = ints(3, 1, 2 * 10**9)
need(n <= 10**5 and c <= 10**5, "n or c is too large")
weight = ints(n, 1, 2 * 10**9 + 3)
glass = line()
need(len(glass) == n and set(glass) <= set("01"), "glass must be n characters 0 or 1")
need(max(weight) <= 2 * 10**9, "a weight is too large")

need(AT == len(DATA), "extra lines at the end")
