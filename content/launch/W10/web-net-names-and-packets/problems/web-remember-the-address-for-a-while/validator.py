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


n = ints(1, 1, 15000)[0]
before = 0
known = set()
for _ in range(n):
    row = line().split(" ")
    need((row[0] == "SET" and len(row) == 5) or (row[0] == "ASK" and len(row) == 3), "an event is SET or ASK with its values")
    need(row[1].isdigit() and str(int(row[1])) == row[1] and before <= int(row[1]) <= 1000000000, "times never go down and are at most 1000000000")
    before = int(row[1])
    need(1 <= len(row[2]) <= 20 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-." for c in row[2]), "a name is not well formed")
    if row[0] == "SET":
        parts = row[3].split(".")
        need(len(parts) == 4 and all(p.isdigit() and str(int(p)) == p and int(p) <= 255 for p in parts), "an address has four numbers")
        need(row[4].isdigit() and str(int(row[4])) == row[4] and int(row[4]) <= 2147483647, "a ttl is from 0 to 2147483647")
        known.add(row[2])
    else:
        need(row[2] in known, "a name is set before it is asked for")

need(AT == len(DATA), "extra lines at the end")
