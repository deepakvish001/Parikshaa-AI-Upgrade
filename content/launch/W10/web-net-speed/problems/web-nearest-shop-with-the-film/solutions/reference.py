import sys
from collections import deque


def main():
    rows = sys.stdin.read().split("\n")
    m, s, room, q = map(int, rows[0].split())
    delay = [list(map(int, rows[1 + i].split())) for i in range(m)]
    origin = list(map(int, rows[1 + m].split()))
    # for every town the shops from best to worst
    choice = [sorted(range(s), key=lambda j: (row[j], j)) for row in delay]
    shut = [False] * s
    last = [{} for _ in range(s)]
    asked = [deque() for _ in range(s)]
    out = []
    for now in range(q):
        word = rows[2 + m + now].split()
        if word[0] != "get":
            shut[int(word[1])] = word[0] == "close"
            continue
        town, song = int(word[1]), word[2]
        shop = next((j for j in choice[town] if not shut[j]), None)
        if shop is None:
            out.append("closed")
            continue
        seen, line = last[shop], asked[shop]
        ms = delay[town][shop]
        if song in seen:
            out.append("%d hit %d" % (shop, ms))
        else:
            if len(seen) == room:
                # entries of the line that are not a song's latest request are old news
                while seen.get(line[0][1]) != line[0][0]:
                    line.popleft()
                del seen[line.popleft()[1]]
            out.append("%d miss %d" % (shop, ms + origin[shop]))
        seen[song] = now
        line.append((now, song))
    print("\n".join(out))


main()
