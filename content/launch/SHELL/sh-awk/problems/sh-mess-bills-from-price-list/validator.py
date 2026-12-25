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


p, q = ints(2, 0)
need(p <= 1000 and 1 <= q <= 4000, "p or q is out of range")
for _ in range(p):
    a = line().split()
    need(len(a) == 2 and a[0].isalpha() and a[0].islower() and 0 <= int(a[1]) <= 1000, "bad price line")
for _ in range(q):
    a = line().split()
    need(len(a) == 3 and a[0].isalpha() and a[1].isalpha() and 1 <= int(a[2]) <= 20, "bad order line")

need(AT == len(DATA), "extra lines at the end")
