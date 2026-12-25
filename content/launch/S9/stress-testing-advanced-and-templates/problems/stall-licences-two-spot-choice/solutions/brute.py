import sys
from functools import lru_cache


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    vendors = [data[2 + 3 * j: 5 + 3 * j] for j in range(m)]

    @lru_cache(maxsize=None)
    def go(j, taken):
        if j == m:
            return 0
        u, v, f = vendors[j]
        best = go(j + 1, taken)
        for spot in (u, v):
            if not taken >> spot & 1:
                best = max(best, f + go(j + 1, taken | 1 << spot))
        return best

    print(go(0, 0))


main()
