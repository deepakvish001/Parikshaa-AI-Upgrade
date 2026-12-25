import sys
from functools import lru_cache


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    q = data[2: 2 + n]
    label = list(range(n))
    for i in range(m):
        u, v = data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1
        a, b = label[u], label[v]
        label = [a if x == b else x for x in label]

    @lru_cache(maxsize=None)
    def go(groups, ports):
        best = len(set(groups))
        for u in range(n):
            for v in range(u + 1, n):
                a, b = groups[u], groups[v]
                if a != b and ports[u] and ports[v]:
                    joined = tuple(a if x == b else x for x in groups)
                    left = list(ports)
                    left[u] -= 1
                    left[v] -= 1
                    best = min(best, go(joined, tuple(left)))
        return best

    print(go(tuple(label), tuple(min(x, n) for x in q)))


main()
