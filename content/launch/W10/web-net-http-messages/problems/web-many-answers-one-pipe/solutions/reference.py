import json
import sys
from bisect import bisect_left


def main():
    rows = sys.stdin.read().split("\n")
    r, p = map(int, rows[0].split())
    methods = rows[1].split()
    pieces = [json.loads(x) for x in rows[2:2 + p]]
    ends = []
    total = 0
    for x in pieces:
        total += len(x)
        ends.append(total)
    text = "".join(pieces)

    def row(at):
        end = text.find("\r\n", at)
        return (None, at) if end < 0 else (text[at:end], end + 2)

    def body_of(at, fields):
        """(the body, where it ends), or None when the text stops before."""
        if fields.get("transfer-encoding", "").lower() == "chunked":
            parts = []
            while True:
                size, at = row(at)
                if size is None:
                    return None
                n = int(size.split(";")[0], 16)
                if n == 0:
                    break
                if at + n + 2 > total:
                    return None
                parts.append(text[at:at + n])
                at += n + 2
            while True:
                extra, at = row(at)
                if extra is None:
                    return None
                if extra == "":
                    return "".join(parts), at
        n = int(fields["content-length"])
        return None if at + n > total else (text[at:at + n], at + n)

    out = []
    at = turn = 0
    while at < total:
        head = text.find("\r\n\r\n", at)
        if head < 0:
            break
        first, *others = text[at:head].split("\r\n")
        at = head + 4
        status = int(first.split(" ")[1])
        fields = {}
        for x in others:
            name, value = x.split(":", 1)
            fields[name.lower()] = value.strip()
        if status < 200:
            got = ("", at)
        else:
            quiet = status in (204, 304) or methods[turn] == "HEAD"
            turn += 1
            got = ("", at) if quiet else body_of(at, fields)
        if got is None:
            break
        at = got[1]
        out.append("%d %d %s" % (bisect_left(ends, at) + 1, status, json.dumps(got[0])))
    out.append("answers %d" % len(out))
    print("\n".join(out))


main()
