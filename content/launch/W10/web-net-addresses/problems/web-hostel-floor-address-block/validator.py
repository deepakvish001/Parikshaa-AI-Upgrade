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


def address(s):
    parts = s.split(".")
    need(len(parts) == 4, "an address has four numbers")
    for x in parts:
        need(x.isascii() and x.isdigit() and str(int(x)) == x and int(x) <= 255, "a number of an address is wrong")


t = ints(1, 1, 2000)[0]
total = 0
for _ in range(t):
    block = line().split("/")
    need(len(block) == 2, "a block has one slash")
    address(block[0])
    need(block[1].isascii() and block[1].isdigit() and str(int(block[1])) == block[1] and int(block[1]) <= 32, "p is from 0 to 32")
    q = ints(1, 1, 50000)[0]
    total += q
    row = line().split(" ")
    need(len(row) == q, "q addresses are expected")
    for a in row:
        address(a)
need(total <= 50000, "too many addresses together")

need(AT == len(DATA), "extra lines at the end")
