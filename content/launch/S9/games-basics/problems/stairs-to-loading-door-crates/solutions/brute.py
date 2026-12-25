import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = tuple(int(x) for x in data[2:2 + n])

    def shift(state, i, c):
        new = list(state)
        new[i] -= c
        new[i - d] += c
        return tuple(new)

    @lru_cache(maxsize=None)
    def win(state):
        return any(not win(shift(state, i, c)) for i in range(d, n) for c in range(1, state[i] + 1))

    for i in range(d, n):
        for c in range(1, a[i] + 1):
            if not win(shift(a, i, c)):
                print(i + 1, c)
                return
    print(-1)


main()
