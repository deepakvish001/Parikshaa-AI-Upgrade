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


n = ints(1, 1, 40000)[0]
word_of = {}
for _ in range(n):
    row = line().split(" ")
    need(len(row) == 2 and row[0].isdigit() and str(int(row[0])) == row[0] and 1 <= int(row[0]) <= 40000, "a piece has a number from 1 to 40000 and a word")
    need(1 <= len(row[1]) <= 8 and all("a" <= c <= "z" for c in row[1]), "a word has 1 to 8 small letters")
    need(word_of.setdefault(row[0], row[1]) == row[1], "a copy has the same word")

need(AT == len(DATA), "extra lines at the end")
