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
q = ints(1, 1, 20000)[0]
for _ in range(q):
    parts = line().split(" ", 2)
    need(len(parts) >= 2 and parts[0] in ("GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"), "not a known method")
    need(re.fullmatch(r"/[!-~]{0,39}", parts[1]) is not None, "the path is not well formed")
    m = re.fullmatch(r"/notices/([0-9]+)", parts[1])
    need(m is None or int(m.group(1)) <= 10 ** 9, "the number is too large")
    if len(parts) == 3:
        need(parts[0] in ("POST", "PUT"), "only POST and PUT have a text")
        need(1 <= len(parts[2]) <= 60 and all(32 <= ord(c) <= 126 and c != "|" for c in parts[2]) and parts[2] == parts[2].strip(), "the text is not allowed")

need(AT == len(DATA), "extra lines at the end")
