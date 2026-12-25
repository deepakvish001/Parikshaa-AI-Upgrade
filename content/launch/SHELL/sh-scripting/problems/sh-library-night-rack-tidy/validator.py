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
n = ints(1, 1)[0]
need(n <= 150, "n is too large")
seen = set()
for _ in range(n):
    f = line().split("|")
    need(len(f) == 2, "two fields")
    p, t = f
    need(re.fullmatch(r"(rack[1-9]/){1,2}[A-Za-z0-9]([A-Za-z0-9 _.]{0,18}[A-Za-z0-9])?", p) is not None, "bad path")
    need(not p.rsplit("/", 1)[1].lower().startswith("rack"), "bad name")
    need(p not in seen, "same path twice")
    seen.add(p)
    need(re.fullmatch(r"([a-z]([a-z ]{0,18}[a-z])?)?", t) is not None, "bad text")

need(AT == len(DATA), "extra lines at the end")
