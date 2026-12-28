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


import json
t = ints(1, 1, 300)[0]
total = 0
for _ in range(t):
    row = line().split(" ", 2)
    need(len(row) == 3 and row[0] in ("GET", "HEAD", "POST", "PUT", "DELETE") and row[2] != "", "method, status, reason")
    need(row[1].isdigit() and 200 <= int(row[1]) <= 599, "a status from 200 to 599")
    for _ in range(ints(1, 0, 8)[0]):
        name, sep, value = line().partition(": ")
        need(sep and name and value and " " not in name and ":" not in name and name.lower() != "content-length", "a header is Name: value")
    text = json.loads(line())
    need(isinstance(text, str) and not any(0xD800 <= ord(c) <= 0xDFFF for c in text), "the body is a string of whole characters")
    total += len(text)
need(total <= 40000, "at most 40000 characters of bodies")

need(AT == len(DATA), "extra lines at the end")
