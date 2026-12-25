import sys
from itertools import permutations


def main():
    n, d = map(int, sys.stdin.read().split())
    for rest in permutations(range(2, n + 1)):
        order = (1,) + rest
        if sum(abs(order[i] - order[i + 1]) for i in range(n - 1)) == d:
            print(*order)
            return
    print(-1)


main()
