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


t = ints(1, 1, 40)[0]
packets = losses = 0
for _ in range(t):
    parts = line().split(" ")
    need(len(parts) >= 5 and all(x.isdigit() and str(int(x)) == x for x in parts), "a case is a line of whole numbers")
    n, w, d, limit, k, *lost = map(int, parts)
    need(1 <= n <= 2000 and 1 <= w <= 2000 and 1 <= d <= 100 and 1 <= limit <= 500, "a number is out of range")
    need(len(lost) == k and k <= 1000, "k lost sendings follow")
    need(all(1 <= x <= 10000 for x in lost) and all(a < b for a, b in zip(lost, lost[1:])), "lost sendings rise from 1 to 10000")
    packets += n
    losses += k
need(packets <= 2000 and losses <= 1000, "the sums are at most 2000 and 1000")

need(AT == len(DATA), "extra lines at the end")
