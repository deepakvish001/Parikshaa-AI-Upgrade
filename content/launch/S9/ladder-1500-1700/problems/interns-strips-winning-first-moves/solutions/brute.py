import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = tuple(int(x) for x in data[2:2 + n])

    def moves(state):
        for i, x in enumerate(state):
            for t in range(1, min(k, x) + 1):
                yield state[:i] + (x - t,) + state[i + 1:]

    @lru_cache(maxsize=None)
    def wins(state):
        return any(not wins(tuple(sorted(nxt))) for nxt in moves(state))

    print(sum(1 for nxt in moves(a) if not wins(tuple(sorted(nxt)))))


main()
