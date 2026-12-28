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


r, q = ints(2, 0, 2000)
need(1 <= q <= 1000, "q is from 1 to 1000")
fine = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-.")


def name_ok(name):
    need(1 <= len(name) <= 40 and set(name) <= fine and name[0] not in "-." and not name.endswith(".."), "a name is not well formed")
    return name.lower().rstrip(".")


kinds, given = {}, {}
for _ in range(r):
    row = line().split(" ")
    need(len(row) == 3 and row[0] in ("A", "CNAME"), "a record has a type, a name and a value")
    name = name_ok(row[1])
    if row[0] == "CNAME":
        need(name not in kinds, "a name with a CNAME has no other record")
        name_ok(row[2])
    else:
        need(kinds.get(name) != "CNAME", "a name with a CNAME has no other record")
        parts = row[2].split(".")
        need(len(parts) == 4 and all(p.isdigit() and str(int(p)) == p and int(p) <= 255 for p in parts), "an address has four numbers")
        have = given.setdefault(name, [])
        need(row[2] not in have and len(have) < 8, "at most 8 different addresses for a name")
        have.append(row[2])
    kinds[name] = row[0]
for _ in range(q):
    name_ok(line())

need(AT == len(DATA), "extra lines at the end")
