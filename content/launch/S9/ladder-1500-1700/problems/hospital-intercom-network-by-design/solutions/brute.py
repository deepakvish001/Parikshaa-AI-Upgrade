import sys
from itertools import product


def measure(n, edges):
    g = [[] for _ in range(n + 1)]
    for u, v in edges:
        g[u].append(v)
        g[v].append(u)
    far = 0
    for s in range(1, n + 1):
        dist = {s: 0}
        queue = [s]
        for u in queue:
            for v in g[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    queue.append(v)
        far = max(far, max(dist.values()))
    return far, sum(1 for u in range(1, n + 1) if len(g[u]) == 1)


def main():
    n, d, l = map(int, sys.stdin.read().split())
    for up in product(*[range(1, i) for i in range(2, n + 1)]):
        edges = [(p, i + 2) for i, p in enumerate(up)]
        if measure(n, edges) == (d, l):
            for u, v in edges:
                print(u, v)
            return
    print(-1)


main()
