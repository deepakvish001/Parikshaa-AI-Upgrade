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


n, k, q = ints(3, 1, 10**5)
need(k >= 2 and q <= 5 * 10**4, "bad k or q")
ints(n, 1, k)
sent = False
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(row and 1 <= row[0] <= 3, "bad type")
    need(len(row) == (3 if row[0] == 1 else 2), "wrong number of values")
    need(all(1 <= x <= k for x in row[1:]), "bad track")
    if row[0] == 1:
        need(row[1] != row[2], "a and b must differ")
    sent = sent or row[0] == 3
need(sent, "nothing to answer")

need(AT == len(DATA), "extra lines at the end")
