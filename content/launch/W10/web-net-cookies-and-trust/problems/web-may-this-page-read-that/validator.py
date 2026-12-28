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


def raw():
    """One line as it is, spaces included."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


ADDRESS = r"[hH][tT][tT][pP][sS]?://[A-Za-z0-9.-]+(:[1-9][0-9]{0,4})?(/[!-~]*)?"


def heads(count):
    names = []
    for _ in range(count):
        row = raw()
        m = re.fullmatch(r"([A-Za-z0-9-]+):([ -~]*)", row)
        need(bool(m) and len(row) <= 300, "a header is not in the right form")
        names.append(m.group(1).lower())
    need(len(set(names)) == len(names), "a header name comes twice")


t = ints(1, 1, 2000)[0]
for _ in range(t):
    need(bool(re.fullmatch(ADDRESS, line())), "the page's address is not in the right form")
    row = line().split(" ")
    need(len(row) == 3 and re.fullmatch(r"[A-Za-z0-9-]+", row[0]) and re.fullmatch(ADDRESS, row[1]) and row[2] in ("yes", "no"), "the request is not in the right form")
    heads(ints(1, 0, 8)[0])
    status, k = ints(2, 0, 599)
    need(status >= 100 and k <= 8, "status or k is out of range")
    heads(k)
    heads(ints(1, 0, 8)[0])

need(AT == len(DATA), "extra lines at the end")
