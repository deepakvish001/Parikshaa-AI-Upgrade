import re
import sys

PARTS = re.compile(r"^(?:(https?):)?(?://([^/?#]*))?([^?#]*)(\?[^#]*)?(#.*)?$")


def without_dots(path):
    done = []
    at = 0
    while at < len(path):
        end = path.find("/", at + 1)
        if end < 0:
            end = len(path)
        step = path[at:end]
        if step in ("/.", "/.."):
            if step == "/..":
                del done[-1:]
            if end == len(path):
                done.append("/")
        else:
            done.append(step)
        at = end
    return "".join(done)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(rows[0])):
        scheme, host, path, query, _ = PARTS.match(rows[at]).groups()
        q = int(rows[at + 1])
        at += 2
        for link in rows[at:at + q]:
            s, h, p, k, f = PARTS.match(link[1:-1]).groups()
            if h is not None:
                p = without_dots(p)
            else:
                h = host
                if p == "":
                    p = path
                    k = query if k is None else k
                elif p[0] == "/":
                    p = without_dots(p)
                else:
                    p = without_dots(re.sub(r"[^/]*$", "", path) + p)
            out.append((s or scheme) + "://" + h + p + (k or "") + (f or ""))
        at += q
    print("\n".join(out))


main()
