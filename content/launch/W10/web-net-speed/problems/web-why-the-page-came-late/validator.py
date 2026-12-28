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


n, setup = ints(2, 0, 40000)
need(n >= 1 and setup <= 1000, "n is at least 1 and setup at most 1000")
for i in range(1, n + 1):
    row = line().split(" ")
    need(len(row) == 4, "a file has a host and three more values")
    need(1 <= len(row[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-." for c in row[0]), "a host is not well formed")
    need(all(x.isdigit() and str(int(x)) == x for x in row[1:3]) and 1 <= int(row[1]) <= 1000000 and 1 <= int(row[2]) <= 9, "ms or priority is out of range")
    if row[3] != "-":
        w = row[3].split(",")
        need(all(x.isdigit() and str(int(x)) == x and 1 <= int(x) < i for x in w), "a need is a smaller file number")
        need(len(set(w)) == len(w) <= 5, "at most 5 different needs")

need(AT == len(DATA), "extra lines at the end")
