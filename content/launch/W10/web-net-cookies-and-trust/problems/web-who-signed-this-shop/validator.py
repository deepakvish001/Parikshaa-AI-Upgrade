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


import re
OFFICE = r"[A-Za-z0-9-]+"
t = ints(1, 1, 3000)[0]
total = 0
for _ in range(t):
    row = line().split(" ")
    need(len(row) == 2 and re.fullmatch(r"[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+", row[0]) and re.fullmatch(r"[0-9]+", row[1]) and int(row[1]) <= 100000, "the host line is not in the right form")
    row = line().split(" ")
    need(4 <= len(row) <= 23 and 0 <= int(row[0]) <= int(row[1]) <= 100000 and re.fullmatch(OFFICE, row[2]), "the licence is not in the right form")
    need(all(re.fullmatch(r"[A-Za-z0-9.*-]+", x) for x in row[3:]), "a name on the licence is not in the right form")
    n = ints(1, 0, 15000)[0]
    total += n
    for _ in range(n):
        row = line()
        need(bool(re.fullmatch(OFFICE + " " + OFFICE + r" [0-9]+ [0-9]+ (yes|no) (-|[0-9]+)", row)), "a paper is not in the right form")
        row = row.split(" ")
        need(int(row[2]) <= int(row[3]) <= 100000 and (row[5] == "-" or int(row[5]) <= 15000), "a paper is out of range")
    row = line().split(" ")
    need(1 <= len(row) <= 20 and all(re.fullmatch(OFFICE, x) for x in row), "the trusted offices are not in the right form")
need(total <= 15000, "the sum of n is at most 15000")

need(AT == len(DATA), "extra lines at the end")
