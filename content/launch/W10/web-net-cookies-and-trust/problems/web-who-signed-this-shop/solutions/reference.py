import re
import sys
from collections import deque


def pattern(name):
    if name[:2] == "*.":
        return r"[^.]+\." + re.escape(name[2:])
    return re.escape(name)


def main():
    rows = iter(sys.stdin.read().split("\n"))
    out = []
    for _ in range(int(next(rows))):
        host, now = next(rows).split()
        now = int(now)
        first, last, signer, *names = next(rows).split()
        usable = {}
        for _ in range(int(next(rows))):
            name, by, a, b, may, limit = next(rows).split()
            if may == "yes" and int(a) <= now <= int(b):
                usable.setdefault(name, []).append((by, 10 ** 9 if limit == "-" else int(limit)))
        trusted = set(next(rows).split())
        if not any(re.fullmatch(pattern(x), host, re.I) for x in names):
            out.append("wrong name")
        elif not int(first) <= now <= int(last):
            out.append("wrong date")
        else:
            depth = {signer: 0}
            line = deque([signer])
            while line:
                office = line.popleft()
                for by, limit in usable.get(office, ()):
                    if by not in depth and depth[office] <= limit:
                        depth[by] = depth[office] + 1
                        line.append(by)
            found = [depth[x] for x in trusted if x in depth]
            out.append("ok %d" % (min(found) + 1) if found else "no trusted chain")
    print("\n".join(out))


main()
