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


n = ints(1, 1)[0]
need(n <= 2000, "n is too large")
for _ in range(n):
    s = line()
    need(s.count(";") == 1, "one ; in a line")
    p, a = s.split(";")
    parts = p.split("/")
    need(1 <= len(p) <= 80 and len(parts) <= 4 and all(parts), "bad path")
    need(all(c.isascii() and (c.isalnum() or c in "_.-/") for c in p), "bad character in path")
    need(parts[-1][0].isalpha() and not parts[-1].endswith("."), "bad file name")
    need(len(a) <= 30 and a == a.strip() and all(c.isascii() and (c.isalpha() or c == " ") for c in a), "bad author")

need(AT == len(DATA), "extra lines at the end")
