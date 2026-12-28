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


t = ints(1, 1, 50)[0]
all_total = all_k = 0
for _ in range(t):
    total, k = ints(2, 0, 40000)
    need(1 <= total <= 20000, "total is from 1 to 20000")
    all_total += total
    all_k += k
    text_of = {}
    for _ in range(k):
        row = line().split(" ")
        need(len(row) == 2 and row[0].isdigit() and str(int(row[0])) == row[0] and 1 <= int(row[0]) <= total, "a piece has a number from 1 to total and a text")
        need(1 <= len(row[1]) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789-" for c in row[1]), "a text has 1 to 8 allowed characters")
        need(text_of.setdefault(row[0], row[1]) == row[1], "a copy has the same text")
need(all_total <= 20000 and all_k <= 40000, "too many pieces over all recipes")

need(AT == len(DATA), "extra lines at the end")
