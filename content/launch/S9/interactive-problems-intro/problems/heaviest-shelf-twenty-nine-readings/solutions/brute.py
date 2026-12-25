import sys


def main():
    n, p, a, b, s = map(int, sys.stdin.read().split())

    def load(i):
        if i == p:
            return 2 * 10**9
        if i < p:
            return 2 * 10**9 - a * (p - i) - i * s % a
        return 2 * 10**9 - b * (i - p) - i * s % b

    best = 1
    while best < n and load(best + 1) > load(best):
        best += 1
    print(best, load(best))


main()
