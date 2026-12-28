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


import base64
n = ints(1, 1, 2000)[0]
total = 0
for _ in range(n):
    s = line()
    need(len(s) >= 4 and s[:3] in ('E "', 'D "') and s[-1] == '"', "a line is E or D and a text between double quotes")
    kind, s = s[0], s[3:-1]
    total += len(s)
    if kind == "D":
        back = base64.b64decode(s, validate=True)
        need(base64.b64encode(back).decode() == s, "a code is not right")
        s = back.decode("utf-8")
    need(all(c == " " or (c.isprintable() and not c.isspace()) for c in s), "a character is not visible")
    need("  " not in s, "two spaces side by side")
need(total <= 600000, "at most 600000 characters in all")

need(AT == len(DATA), "extra lines at the end")
