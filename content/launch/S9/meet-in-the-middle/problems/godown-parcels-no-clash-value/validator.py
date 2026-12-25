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


n, m = ints(2, 0, 630)
need(1 <= n <= 36, "n is out of range")
need(m <= n * (n - 1) // 2, "too many pairs")
ints(n, 1, 10**9)
seen = set()
for _ in range(m):
    p, q = ints(2, 1, n)
    need(p != q, "a parcel cannot clash with itself")
    key = (min(p, q), max(p, q))
    need(key not in seen, "a pair is repeated")
    seen.add(key)

need(AT == len(DATA), "extra lines at the end")
