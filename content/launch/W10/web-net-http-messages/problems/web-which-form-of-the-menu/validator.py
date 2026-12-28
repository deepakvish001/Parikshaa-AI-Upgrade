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

NAME = r"[A-Za-z0-9+.-]+"
RANGE = re.compile(r"(\*/\*|%s/\*|%s/%s)( ?; ?[qQ]=(0(\.[0-9]{1,3})?|1(\.0{1,3})?))?" % (NAME, NAME, NAME))
FORM = re.compile("%s/%s" % (NAME, NAME))
t = ints(1, 1, 300)[0]
total = 0
for _ in range(t):
    accept, forms = line(), line()
    total += len(accept) + len(forms) + 2
    if accept:
        seen = set()
        for item in re.split(" ?, ?", accept):
            m = RANGE.fullmatch(item)
            need(m, "a range with an optional weight")
            need(m[1].lower() not in seen, "no range twice")
            seen.add(m[1].lower())
        need(len(seen) <= 200, "at most 200 ranges")
    forms = forms.lower().split(" ")
    need(len(forms) <= 200 and len(set(forms)) == len(forms) and all(FORM.fullmatch(x) for x in forms), "1 to 200 different media types")
need(total <= 299990, "at most 300000 characters")

need(AT == len(DATA), "extra lines at the end")
