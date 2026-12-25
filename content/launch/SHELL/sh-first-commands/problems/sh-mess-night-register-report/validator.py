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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


def name():
    s = raw()
    need(len(s) <= 30 and s.endswith(".txt") and all(c.isascii() and (c.isalnum() or c == " ") for c in s[:-4]), "a bad file name")
    return s


f, rate = ints(2, 0, 500)
need(f <= 40 and rate >= 1, "bad first line")
seen = set()
for _ in range(f):
    file = name()
    need(file not in seen, "a file twice")
    seen.add(file)
    k = ints(1, 1, 500)[0]
    for _ in range(k):
        s = raw()
        need(1 <= len(s) <= 40 and all(c.isascii() and (c.isalnum() or c in " *.") for c in s), "a bad line")
q = ints(1, 0, 100)[0]
for _ in range(q):
    name()

need(AT == len(DATA), "extra lines at the end")
