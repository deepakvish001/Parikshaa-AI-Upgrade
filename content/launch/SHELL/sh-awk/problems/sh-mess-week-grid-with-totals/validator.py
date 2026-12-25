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


p, e = ints(2, 1)
need(p <= 100 and e <= 5000, "too large")
items = set()
for _ in range(p):
    a = line().split()
    need(len(a) == 2 and a[0].isalpha() and 0 <= int(a[1]) <= 500 and a[0] not in items, "bad price line")
    items.add(a[0])
days = set()
for _ in range(e):
    a = line().split()
    need(len(a) == 3 and a[0].isalpha() and a[1] in items and -50 <= int(a[2]) <= 100, "bad ledger line")
    days.add(a[0])
need(len(days) <= 14, "too many days")

need(AT == len(DATA), "extra lines at the end")
