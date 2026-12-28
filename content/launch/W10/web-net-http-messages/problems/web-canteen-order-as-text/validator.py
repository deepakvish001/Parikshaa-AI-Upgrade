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
t = ints(1, 1, 2000)[0]
total = 0
for _ in range(t):
    k = ints(1, 3, 20000)[0]
    total += k
    rows = [line() for _ in range(k)]
    need(all(len(r) <= 200 and all(32 <= ord(c) <= 126 for c in r) for r in rows), "a line has at most 200 visible characters")
    need(re.fullmatch(r"[A-Z]+ /[!-~]* HTTP/1\.1", rows[0]) is not None and "#" not in rows[0], "the first line is not well formed")
    need("" in rows, "no empty line ends the headers")
    end = rows.index("")
    fields = rows[1:end]
    need(all(re.fullmatch(r"[A-Za-z][A-Za-z\-]*: [!-~]([ -~]*[!-~])?", f) for f in fields), "a header line is not well formed")
    need([f.split(":")[0].lower() for f in fields].count("host") == 1, "Host must be there once")
    need(any(re.fullmatch(r"Host: [a-z0-9.\-]+(:[0-9]+)?", f) for f in fields), "the Host line is not well formed")
    size = sum(len(r) for r in rows[end + 1:]) + 2 * max(0, k - end - 2)
    lengths = [f.split(": ")[1] for f in fields if f.startswith("Content-Length:")]
    need(lengths == ([str(size)] if k > end + 1 else []) and (k == end + 1 or size > 0), "the length of the body is not the written one")
need(total <= 20000, "too many lines")
need(line() == "end", "the last line is end")

need(AT == len(DATA), "extra lines at the end")
