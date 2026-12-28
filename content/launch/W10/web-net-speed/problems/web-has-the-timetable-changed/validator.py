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
TAG = r'(?:W/)?"[!#-~]{0,12}"'
t = ints(1, 1, 40)[0]
total = 0


def number(x, lo, hi):
    need(x.isdigit() and str(int(x)) == x and lo <= int(x) <= hi, "a whole number in its range")
    return int(x)


for _ in range(t):
    row = line().split(" ")
    need(len(row) == 4 and re.fullmatch(TAG, row[0]) is not None, "tag, changed, size and q")
    number(row[1], 0, 1000000000)
    number(row[2], 1, 1000000)
    q = number(row[3], 1, 4000)
    total += q
    for _ in range(q):
        method, k = line().split(" ")
        need(method in ("GET", "HEAD", "PUT", "DELETE"), "a known method")
        seen = set()
        for _ in range(number(k, 0, 3)):
            name, value = line().split(": ", 1)
            need(name not in seen, "a header comes once")
            seen.add(name)
            if name == "If-Modified-Since":
                number(value, 0, 1000000000)
            else:
                need(name in ("If-Match", "If-None-Match"), "a known header")
                need(value == "*" or re.fullmatch(TAG + "(?: ?, ?" + TAG + "){0,9}", value) is not None, "a list of 1 to 10 tags or a star")
need(total <= 4000, "at most 4000 requests")

need(AT == len(DATA), "extra lines at the end")
