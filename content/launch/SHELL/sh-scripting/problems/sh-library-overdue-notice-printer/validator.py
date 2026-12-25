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


n, grace, rate, cap = ints(4, 0)
need(1 <= n <= 300 and grace <= 1000 and 1 <= rate <= 100 and cap <= 100000, "a number is out of range")
for _ in range(n):
    f = line().split("|")
    need(len(f) == 4, "four fields")
    for s in (f[0], f[1], f[3]):
        need(len(s) <= 40 and all(32 <= ord(c) < 127 for c in s) and s == s.strip(), "bad text")
    need(f[0] and f[1] and f[2].isdigit() and int(f[2]) <= 1000, "bad field")

need(AT == len(DATA), "extra lines at the end")
