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


t = ints(1, 1)[0]
need(t <= 40, "t is too large")
total = 0
for _ in range(t):
    b, m = ints(2, 0)
    need(1 <= b <= 20, "b out of range")
    total += m
    need(total <= 3000, "too many actions")
    seen = set()
    for _ in range(b):
        c, v = line().split()
        need(1 <= len(c) <= 4 and c.isalnum() and c not in seen and 0 <= int(v) <= 100, "bad shelf line")
        seen.add(c)
    for _ in range(m):
        op, a = line().split()
        need(op in ("take", "give", "try", "close"), "bad action")
        if op == "close":
            need(len(a) == 1 and a.isdigit(), "bad K")
        else:
            need(1 <= len(a) <= 4 and a.isalnum(), "bad code")

need(AT == len(DATA), "extra lines at the end")
