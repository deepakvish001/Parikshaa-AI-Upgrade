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


R, C, k = ints(3, 1, 50000)
need(2 <= R <= 10**4 and 2 <= C <= 10**4, "R and C must be in 2..10000")
for _ in range(k):
    p = line().split()
    need(len(p) == 3 and p[0] in ("P", "S"), "a worker line is a type and two numbers")
    need(1 <= int(p[1]) <= R and 1 <= int(p[2]) <= C, "the tile is outside the platform")

need(AT == len(DATA), "extra lines at the end")
