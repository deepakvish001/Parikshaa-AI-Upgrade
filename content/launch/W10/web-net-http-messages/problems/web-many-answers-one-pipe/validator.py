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


import json
import re

r, p = ints(2, 1, 150000)
need(r <= 20000, "at most 20000 requests")
methods = line().split(" ")
need(len(methods) == r and all(x in ("GET", "HEAD", "POST", "PUT", "DELETE") for x in methods), "r methods")
pieces = []
for _ in range(p):
    x = json.loads(line())
    need(isinstance(x, str) and x.isascii(), "a piece is an ASCII string")
    pieces.append(x)
text = "".join(pieces)
total = len(text)
need(total <= 200000, "at most 200000 letters")
at = turn = 0
while at < total:
    head = text.find("\r\n\r\n", at)
    if head < 0:
        break
    rows = text[at:head].split("\r\n")
    at = head + 4
    need(re.fullmatch(r"HTTP/1\.1 [1-5][0-9][0-9] [ -~]*", rows[0]), "a status line")
    status = int(rows[0][9:12])
    need(status != 101, "101 would end HTTP on this connection")
    f = {}
    for x in rows[1:]:
        m = re.fullmatch(r"([A-Za-z0-9-]+): ([!-~]([ -~]*[!-~])?)", x)
        need(m, "a header is Name: value")
        need(m[1].lower() not in f or m[1].lower() not in ("content-length", "transfer-encoding"), "a length header once")
        f[m[1].lower()] = m[2]
    need(re.fullmatch("[0-9]{1,6}", f.get("content-length", "0")), "a plain length")
    need(f.get("transfer-encoding", "chunked").lower() == "chunked", "only chunked")
    if status < 200:
        continue
    need(turn < r, "more answers than requests")
    quiet = status in (204, 304) or methods[turn] == "HEAD"
    turn += 1
    if quiet:
        continue
    if "transfer-encoding" in f:
        size = 1
        while size:
            end = text.find("\r\n", at)
            if end < 0:
                at = total
                break
            m = re.fullmatch(r"([0-9A-Fa-f]{1,8})(;[!-~]*)?", text[at:end])
            need(m, "a chunk size")
            size = int(m[1], 16)
            at = end + 2
            if size:
                at += size
                need(text[at:at + 2] == "\r\n"[:max(0, total - at)], "a line end after a chunk")
                at += 2
        while at < total:
            end = text.find("\r\n", at)
            if end < 0:
                at = total
                break
            last = end == at
            at = end + 2
            if last:
                break
    else:
        need("content-length" in f, "some length must be there")
        at += int(f["content-length"])

need(AT == len(DATA), "extra lines at the end")
