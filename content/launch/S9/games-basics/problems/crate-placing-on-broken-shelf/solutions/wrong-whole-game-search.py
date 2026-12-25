import sys
from functools import lru_cache


def main():
    data = sys.stdin.read().split()
    n, k, shelf = int(data[0]), int(data[1]), data[2]
    free = sum(1 << i for i in range(n) if shelf[i] == ".")
    block = (1 << k) - 1

    @lru_cache(maxsize=None)
    def win(state):
        for start in range(n - k + 1):
            m = block << start
            if state & m == m and not win(state ^ m):
                return True
        return False

    for start in range(n - k + 1):
        m = block << start
        if free & m == m and not win(free ^ m):
            print(start + 1)
            return
    print(-1)


main()
