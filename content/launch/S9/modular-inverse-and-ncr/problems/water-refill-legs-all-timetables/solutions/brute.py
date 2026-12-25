import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, L = data[:3]
    x = data[3:]
    total = 0
    for halts in itertools.combinations(x, k):
        for a, b in zip(halts, halts[1:]):
            if b - a > L:
                total += 1
    print(total % 1000000007)


main()
