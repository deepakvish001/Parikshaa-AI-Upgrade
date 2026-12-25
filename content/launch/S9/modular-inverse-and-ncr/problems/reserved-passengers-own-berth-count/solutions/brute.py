import sys
import itertools


def main():
    n, b, m, k = map(int, sys.stdin.read().split())
    total = 0
    for seats in itertools.permutations(range(1, b + 1), n):
        if sum(1 for i in range(m) if seats[i] == i + 1) == k:
            total += 1
    print(total % 1000000007)


main()
