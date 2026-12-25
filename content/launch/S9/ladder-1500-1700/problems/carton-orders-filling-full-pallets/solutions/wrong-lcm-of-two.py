import sys
from math import gcd


def count_choices(n, k, a, b, c):
    divisors = []
    for p in range(1, int(k ** 0.5) + 1):
        if k % p == 0:
            divisors.append(p)
            if p * p != k:
                divisors.append(k // p)
    groups = []
    for values in (a, b, c):
        count = {}
        for x in values:
            g = gcd(x, k)
            count[g] = count.get(g, 0) + 1
        groups.append(count)
    ca, cb, cc = groups
    multiples = {h: sum(m for g, m in cc.items() if g % h == 0) for h in divisors}
    total = 0
    for g1, m1 in ca.items():
        for g2, m2 in cb.items():
            have = g1 // gcd(g1, g2) * g2
            total += m1 * m2 * multiples[k // have]  # viz: pair
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(count_choices(n, k, d[2:2 + n], d[2 + n:2 + 2 * n], d[2 + 2 * n:]))


main()
