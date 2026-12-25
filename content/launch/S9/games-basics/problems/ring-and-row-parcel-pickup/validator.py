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


t = ints(1, 1, 15000)[0]
for _ in range(t):
    p = line()
    need(len(p) == 3 if isinstance(p, list) else len(p.split()) == 3, "three fields")
    q = p if isinstance(p, list) else p.split()
    need(q[0].isdigit() and q[1].isdigit(), "integers")
    need(1 <= int(q[0]) <= 10**18 and 1 <= int(q[1]) <= 10**18, "range")
    need(q[2] in ("row", "ring"), "shape")

need(AT == len(DATA), "extra lines at the end")
