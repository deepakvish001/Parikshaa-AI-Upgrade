import sys


def lengths(state):
    seen = set()
    out = []
    for start in range(len(state)):
        size = 0
        at = start
        while at not in seen:
            seen.add(at)
            size += 1
            at = state[at] - 1
        if size:
            out.append(size)
    return out


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, s = d[0], d[1]
    start = tuple(d[2:n + 2])
    dist = {start: 0}
    queue = [start]
    for state in queue:
        if s in lengths(state):
            print(dist[state])
            return
        for i in range(n):
            for j in range(i + 1, n):
                nxt = list(state)
                nxt[i], nxt[j] = nxt[j], nxt[i]
                nxt = tuple(nxt)
                if nxt not in dist:
                    dist[nxt] = dist[state] + 1
                    queue.append(nxt)


main()
