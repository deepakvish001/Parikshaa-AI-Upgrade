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
import re


def raw():
    return line().rstrip("\n")


u, k, q = ints(3, 0, 10000)
need(1 <= u <= 3000 and k <= 3000 and q >= 1, "the counts are out of range")
names, tokens = set(), set()
PATHS = r"/[A-Za-z0-9/]*"
for _ in range(u):
    parts = raw().split(" ", 2)
    need(len(parts) == 3 and re.fullmatch(r"[A-Za-z0-9_]{1,12}", parts[0]), "a user line is a name, paths and a password")
    need(all(re.fullmatch(PATHS, p) for p in parts[1].split(",")), "a path is wrong")
    p = parts[2]
    need(1 <= len(p) <= 30 and p == p.strip() and all(c == " " or (c.isprintable() and not c.isspace()) for c in p), "a password is wrong")
    names.add(parts[0])
need(len(names) == u, "two names are the same")
for _ in range(k):
    parts = raw().split(" ")
    need(len(parts) == 3 and re.fullmatch(r"[A-Za-z0-9._~+/-]+=*", parts[0]) and parts[1] in names and parts[2].isdigit() and int(parts[2]) <= 10**9, "a token line is wrong")
    tokens.add(parts[0])
need(len(tokens) == k, "two tokens are the same")
for _ in range(q):
    parts = raw().split(" ", 2)
    need(len(parts) == 3 and parts[0].isdigit() and int(parts[0]) <= 10**9 and re.fullmatch(PATHS, parts[1]), "a request line is wrong")
    head = parts[2]
    need(head == head.strip() and 1 <= len(head) <= 200, "a header is wrong")
    m = re.fullmatch(r"(?i:basic) (.*)", head)
    if m:
        need(base64.b64encode(base64.b64decode(m.group(1), validate=True)).decode() == m.group(1), "a code is not right")
        base64.b64decode(m.group(1)).decode("utf-8")
    m = re.fullmatch(r"(?i:bearer) (.*)", head)
    if m:
        need(re.fullmatch(r"[A-Za-z0-9._~+/-]+=*", m.group(1)), "a token is wrong")

need(AT == len(DATA), "extra lines at the end")
