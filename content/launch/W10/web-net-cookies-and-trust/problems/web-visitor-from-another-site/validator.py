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
HOST = r"[a-z0-9-]+(\.[a-z0-9-]+)*"
e, c, q = ints(3, 1, 8000)
need(e <= 5000 and c <= 20, "e or c is too large")
row = line().split(" ")
need(len(row) == e and all(re.fullmatch(HOST, x) and len(x) <= 60 for x in row), "the endings are not in the right form")
names = set()
for _ in range(c):
    row = line()
    need(bool(re.fullmatch(r"[A-Za-z0-9_-]+ ([A-Za-z]+|-) (yes|no)", row)), "a cookie is not in the right form")
    names.add(row.split(" ")[0])
need(len(names) == c, "cookie names are different")
for _ in range(q):
    row = line().split(" ")
    need(len(row) == 4 and row[0] in ("GET", "HEAD", "OPTIONS", "TRACE", "POST", "PUT", "PATCH", "DELETE") and row[1] in ("move", "part"), "a request is not in the right form")
    for k in (2, 3):
        if k == 2 and row[k] == "-":
            continue
        m = re.fullmatch(r"https?://(" + HOST + r")(:[1-9][0-9]{0,4})?", row[k])
        need(bool(m) and len(m.group(1)) <= 60, "an address is not in the right form")

need(AT == len(DATA), "extra lines at the end")
