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


q = ints(1, 1, 10000)[0]
for _ in range(q):
    row = line().split(" ", 3)
    need(len(row) == 4 and row[0] in ("own", "shared"), "place, age, passed and a value")
    need(all(x.isdigit() and str(int(x)) == x and int(x) <= 100000000 for x in row[1:3]), "whole seconds")
    text = row[3]
    if text == "-":
        continue
    need(1 <= len(text) <= 200 and text == text.strip(), "a value of 1 to 200 characters without spaces at its ends")
    seen = set()
    for piece in text.split(","):
        need(not piece.startswith("  ") and not piece.endswith("  "), "at most one space beside a comma")
        name, eq, value = piece.strip(" ").partition("=")
        need(name != "" and all(c.isascii() and (c.isalnum() or c == "-") for c in name), "a name of letters, digits and -")
        need(eq == "" or (value != "" and all(c.isascii() and (c.isalnum() or c == "-") for c in value)), "a plain value")
        name = name.lower()
        need(name not in seen, "no name twice")
        seen.add(name)
        if name in ("max-age", "s-maxage"):
            need(value.isdigit() and str(int(value)) == value and int(value) <= 100000000, "a lifetime is a whole number")
        if name in ("no-store", "no-cache", "private"):
            need(eq == "", "this directive has no value")

need(AT == len(DATA), "extra lines at the end")
