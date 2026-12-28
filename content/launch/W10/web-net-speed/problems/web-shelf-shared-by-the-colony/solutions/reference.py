import sys


def main():
    rows = sys.stdin.read().split("\n")
    origin = {}
    # (url, the named headers with their values) -> [tag, fresh until, may be given until]
    shelf = {}
    owned = {}
    calls = 0
    out = []
    for row in rows[1:int(rows[0]) + 1]:
        kind, when, url, *rest = row.split()
        now = int(when)
        if kind == "SET":
            origin[url] = (rest[0], int(rest[1]), int(rest[2]), int(rest[3]), rest[4])
            continue
        if kind == "SEND":
            if rest[1][0] in "23":
                for k in owned.pop(url, ()):
                    del shelf[k]
            continue
        asked = dict(x.split("=") for x in rest)
        version, size, life, swr, vary = origin[url]
        if vary == "*":
            calls += 1
            out.append("miss %s %d" % (version, size))
            continue
        named = [] if vary == "-" else vary.split(",")
        # the vary of a URL never changes, so the origin's present one is also the stored one
        where = (url, frozenset((h, asked[h]) for h in named if h in asked))
        current = ".".join([version] + [asked.get(h, "none") for h in named])
        held = shelf.get(where)
        if held and now < held[1]:
            out.append("hit %s 0" % held[0])
            continue
        calls += 1
        unchanged = held is not None and held[0] == current
        if held and now < held[2]:
            word = "stale " + held[0]
        elif unchanged:
            word = "304 " + current
        else:
            word = "miss " + current
        out.append("%s %d" % (word, 0 if unchanged else size))
        shelf[where] = [current, now + life, now + life + swr]
        owned.setdefault(url, set()).add(where)
    out.append(calls)
    print("\n".join(map(str, out)))


main()
