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


m, s, room, q = ints(4, 1, 60000)
need(m <= 50 and s <= 20 and room <= 30000, "m, s and room in range")
for _ in range(m + 1):
    ints(s, 1, 1000)
gets = 0
for _ in range(q):
    word = line().split(" ")
    need(all(x.isdigit() and str(int(x)) == x for x in word[1:]), "whole numbers after the word")
    if word[0] == "get":
        need(len(word) == 3 and int(word[1]) < m and 1 <= int(word[2]) <= 1000000000, "get, a town and a song")
        gets += 1
    else:
        need(word[0] in ("open", "close") and len(word) == 2 and int(word[1]) < s, "open or close and a shop")
need(gets >= 1, "at least one get")

need(AT == len(DATA), "extra lines at the end")
