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

HOST = r"(?:[a-z][a-z0-9-]*\.)+(?:test|example)"
CHARS = r"A-Za-z0-9\-._~,;=&+"
END = r"(?:\?[" + CHARS + r"/?:]*)?(?:#[" + CHARS + r"/?:]*)?"
FULL = re.compile(r"(?:https?:)?//" + HOST + r"(/[" + CHARS + r"/]*)" + END)
REST = re.compile(r"(?!//)[" + CHARS + r"/]*" + END)

t = ints(1, 1, 200)[0]
total = letters = 0
for _ in range(t):
    page = line()
    m = FULL.fullmatch(page)
    need(m and page.startswith("http") and len(page) <= 200, "the page address is wrong")
    need(not any(x.startswith(".") for x in m.group(1).split("/")), "a page has no dot pieces")
    need("?" not in page.split("#")[0] or not page.split("#")[0].endswith("?") or page.split("#")[0].count("?") > 1, "a page has a query with something in it")
    q = ints(1, 1, 3000)[0]
    total += q
    for _ in range(q):
        text = line()
        need(text[:1] == "<" and text[-1:] == ">" and len(text) >= 2, "a link stands between < and >")
        text = text[1:-1]
        letters += len(text)
        need(len(text) <= 5000 and (FULL.fullmatch(text) or REST.fullmatch(text)), "a link is wrong")
        path = re.split(r"[?#]", text)[0]
        need(not any(x.startswith(".") and x not in (".", "..") for x in path.split("/")), "only dot pieces start with a dot")
need(total <= 3000 and letters <= 400000, "too many links together")

need(AT == len(DATA), "extra lines at the end")
