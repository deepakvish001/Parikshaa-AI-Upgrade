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


m, s, e = ints(3, 0)
need(m <= 10 and s <= 2000 and e <= 5000, "too large")
seen = set()
for _ in range(m):
    a = line().split()
    need(len(a) == 2 and a[0].isalpha() and 0 <= int(a[1]) <= 500 and a[0] not in seen, "bad rate line")
    seen.add(a[0])
rolls = set()
for _ in range(s):
    a = line().split()
    need(len(a) == 2 and a[0].isdigit() and a[0][0] != "0" and a[1].isalpha() and a[0] not in rolls, "bad register line")
    rolls.add(a[0])
for _ in range(e):
    a = line().split()
    need(len(a) == 2 and a[0].isdigit() and a[0][0] != "0" and a[1].isalpha(), "bad swipe line")

need(AT == len(DATA), "extra lines at the end")
