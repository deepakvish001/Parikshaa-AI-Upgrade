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


n = ints(1, 1, 10000)[0]
before = 0
vary = {}


def number(x, lo, hi, what):
    need(x.isdigit() and str(int(x)) == x and lo <= int(x) <= hi, what)


for _ in range(n):
    row = line().split(" ")
    need(len(row) >= 3 and row[0] in ("SET", "GET", "SEND"), "an event is SET, GET or SEND")
    number(row[1], before, 1000000000, "times never go down and are at most 1000000000")
    before = int(row[1])
    u = row[2]
    need(1 <= len(u) <= 30 and u[0] == "/" and all(33 <= ord(c) < 127 for c in u), "a url is not well formed")
    if row[0] == "SET":
        need(len(row) == 8, "SET has seven values")
        need(1 <= len(row[3]) <= 8 and row[3].isalnum() and row[3].isascii(), "a version is letters and digits")
        number(row[4], 1, 1000000, "a size is from 1 to 1000000")
        number(row[5], 0, 1000000000, "life is out of range")
        number(row[6], 0, 1000000000, "swr is out of range")
        names = row[7].split(",")
        need(row[7] in ("-", "*") or all(x and all(c in "abcdefghijklmnopqrstuvwxyz-" for c in x) and x[0] != "-" for x in names), "vary is not well formed")
        need(len(names) <= 3 and len(set(names)) == len(names), "at most three different names")
        need(vary.setdefault(u, row[7]) == row[7], "the vary of a url never changes")
    else:
        need(u in vary, "a url is set before it is used")
        if row[0] == "SEND":
            need(len(row) == 5 and row[3] in ("PUT", "POST", "DELETE"), "SEND has a method and a status")
            number(row[4], 200, 599, "a status is from 200 to 599")
        else:
            seen = set()
            for pair in row[3:]:
                a, _, b = pair.partition("=")
                need(a and b and "=" not in b and all(c in "abcdefghijklmnopqrstuvwxyz-" for c in a) and a not in seen, "a header is name=value, each name once")
                seen.add(a)

need(AT == len(DATA), "extra lines at the end")
