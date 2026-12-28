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


t = ints(1, 1, 200)[0]
total = 0
for _ in range(t):
    b, r, s, q = ints(4, 1, 1000000)
    need(s <= 86400 and q <= 25000, "s is at most 86400 and q at most 25000")
    total += q
    before = 0
    for _ in range(q):
        row = line().split(" ")
        need(len(row) == 3, "a request has a time, a client and a cost")
        need(row[0].isdigit() and str(int(row[0])) == row[0] and before <= int(row[0]) <= 1000000000, "times never go down and are at most 1000000000")
        before = int(row[0])
        need(1 <= len(row[1]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in row[1]), "a client is small letters or digits")
        need(row[2].isdigit() and str(int(row[2])) == row[2] and 1 <= int(row[2]) <= 2000000, "a cost is from 1 to 2000000")
need(total <= 25000, "the sum of q is at most 25000")

need(AT == len(DATA), "extra lines at the end")
