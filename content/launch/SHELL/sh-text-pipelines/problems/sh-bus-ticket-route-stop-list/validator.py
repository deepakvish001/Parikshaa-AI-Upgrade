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


n = ints(1, 0, 20000)[0]
for i in range(n):
    p = line().split(",")
    need(len(p) == 3 and p[0] == "T%d" % (i + 1), "bad ticket")
    need(p[1].isdigit() and 1 <= int(p[1]) <= 999 and p[1][0] != "0", "bad route")
    need(p[2].isalpha() and p[2].islower() and len(p[2]) <= 10, "bad stop")

need(AT == len(DATA), "extra lines at the end")
