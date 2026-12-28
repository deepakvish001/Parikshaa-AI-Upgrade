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
t = ints(1, 1, 50)[0]
total = 0
for _ in range(t):
    row = line()
    need(re.fullmatch(r"([a-z_]|\([1-9][0-9]*,[1-9][0-9]*\))+", row) is not None, "a song of letters, _ and marks")
    for word, back, length in re.findall(r"([a-z_]+)|\((\d+),(\d+)\)", row):
        if word:
            total += len(word)
        else:
            need(int(back) <= 200000 and int(length) <= 200000, "numbers of a mark are at most 200000")
            total += int(length)
need(total <= 200000, "letters and lengths are at most 200000 together")

need(AT == len(DATA), "extra lines at the end")
