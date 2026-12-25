import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    piles = tuple(sorted(int(x) for x in data[1:1 + int(data[0])]))

    def moves(state):
        for i, x in enumerate(state):
            for take in range(1, x // 2 + 1):
                yield tuple(sorted(state[:i] + (x - take,) + state[i + 1:]))

    @lru_cache(maxsize=None)
    def win(state):
        return any(not win(next_state) for next_state in moves(state))

    print(sum(1 for next_state in moves(piles) if not win(next_state)))


main()
