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

FULL = re.compile(r"https?://[a-z0-9.-]+(:[1-9][0-9]*)?/[!-~]*")


def address(a):
    need(FULL.fullmatch(a) and len(a) <= 60 and "#" not in a, "a full address")
    need(not re.match(r"(http://[^/]*:80|https://[^/]*:443)/", a), "no default port")


m, q = ints(2, 0, 8000)
need(1 <= q <= 5000, "q from 1 to 5000")
seen = set()
for _ in range(m):
    row = line().split(" ")
    need(len(row) == 3, "address, status, location")
    address(row[0])
    need(row[0] not in seen, "no address twice")
    seen.add(row[0])
    need(row[1].isdigit() and 200 <= int(row[1]) <= 599, "a status from 200 to 599")
    if row[2] != "-":
        if row[2][0] == "/":
            need(not row[2].startswith("//") and len(row[2]) <= 60 and "#" not in row[2], "a path with one slash in front")
        else:
            address(row[2])
for _ in range(q):
    row = line().split(" ")
    need(len(row) == 4 and row[0] in ("GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"), "method, address, body, pass")
    address(row[1])
    need(row[2] in ("yes", "no") and row[3] in ("yes", "no"), "yes or no")
    need(row[2] == "no" or row[0] not in ("GET", "HEAD"), "GET and HEAD have no body")

need(AT == len(DATA), "extra lines at the end")
