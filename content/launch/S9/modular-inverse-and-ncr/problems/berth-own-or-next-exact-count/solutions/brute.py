import sys
import itertools


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for seats in itertools.permutations(range(1, n + 1)):
        if sum(1 for i, berth in enumerate(seats, 1) if berth in (i, i + 1)) == k:
            total += 1
    print(total % 1000000007)


main()
