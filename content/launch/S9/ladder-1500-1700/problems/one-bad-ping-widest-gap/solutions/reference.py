import sys
from math import gcd


def widest_gap(n, t):
    diff = [abs(x - t[0]) for x in t]
    after = [0] * (n + 1)
    for i in range(n - 1, 0, -1):
        after[i] = gcd(after[i + 1], diff[i])
    first = 0
    for i in range(2, n):
        first = gcd(first, abs(t[i] - t[1]))
    if first == 0:
        return 0
    best, before = first, 0
    for i in range(1, n):
        g = gcd(before, after[i + 1])  # viz: skip
        if g == 0:
            return 0
        best = max(best, g)
        before = gcd(before, diff[i])
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(widest_gap(d[0], d[1:]))


main()
