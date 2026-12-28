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
c, q = ints(2, 1, 2000)
need(c <= 300, "at most 300 cookies")
HOST = r"[a-z0-9-]+(\.[a-z0-9-]+)*"
PATH = r"/[^\s?#]*"
seen = set()
for _ in range(c):
    p = line().split()
    need(len(p) == 5 and len(p[0]) <= 30 and re.fullmatch(r"[^\s;=]+=[^\s;]*", p[0]), "a pair is wrong")
    need(re.fullmatch(HOST, p[1]) and len(p[1]) <= 60 and p[2] in ("wide", "exact"), "a domain is wrong")
    need(re.fullmatch(PATH, p[3]) and len(p[3]) <= 60 and p[4] in ("secure", "any"), "a path is wrong")
    seen.add((p[0].split("=")[0], p[1], p[3]))
need(len(seen) == c, "two cookies have the same name, domain and path")
for _ in range(q):
    p = line().split()
    need(len(p) == 3 and p[0] in ("http", "https"), "a request is wrong")
    need(re.fullmatch(HOST, p[1]) and len(p[1]) <= 60 and re.fullmatch(PATH, p[2]) and len(p[2]) <= 60, "a request's host or path is wrong")

need(AT == len(DATA), "extra lines at the end")
