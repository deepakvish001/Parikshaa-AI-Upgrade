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


def number(s):
    parts = s.split(".")
    need(len(parts) == 4 and all(x.isdigit() and str(int(x)) == x and int(x) <= 255 for x in parts), "an address has four numbers 0 to 255")
    v = 0
    for x in parts:
        v = v * 256 + int(x)
    return v


r, q = ints(2, 1, 1000)
need(r <= 100, "at most 100 routers")
for i in range(1, r + 1):
    m = ints(1, 0, 40)[0]
    seen = set()
    for _ in range(m):
        row = line().split(" ")
        need(len(row) == 2 and row[0].count("/") == 1, "a line is: block target")
        a, p = row[0].split("/")
        need(p.isdigit() and str(int(p)) == p and int(p) <= 32, "p from 0 to 32")
        need(number(a) % (1 << (32 - int(p))) == 0, "bits after the prefix are 0")
        need(row[0] not in seen, "no block twice")
        seen.add(row[0])
        need(row[1] == "here" or (row[1].isdigit() and str(int(row[1])) == row[1] and 1 <= int(row[1]) <= r and int(row[1]) != i), "a target is another router or here")
for _ in range(q):
    row = line().split(" ")
    need(len(row) == 3 and row[0].isdigit() and row[2].isdigit(), "a packet is: router address limit")
    need(1 <= int(row[0]) <= r and 1 <= int(row[2]) <= 255, "router or hop limit out of range")
    number(row[1])

need(AT == len(DATA), "extra lines at the end")
