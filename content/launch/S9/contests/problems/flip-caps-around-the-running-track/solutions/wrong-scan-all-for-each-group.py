import sys
from math import gcd


def best_score(n, k, a):
    # a: the card numbers around the ring. Return the largest total.
    g = gcd(n, k)
    total = sum(abs(x) for x in a)
    lost = [0, 0]
    for r in range(g):
        group = [a[i] for i in range(n) if i % g == r]
        odd = sum(x < 0 for x in group) % 2
        cost = 2 * min(map(abs, group))
        lost[1 - odd] += cost  # viz: group
    if (k // g) % 2 == 0:
        return total - lost[0]
    return total - min(lost)


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]
    print(best_score(n, k, a))


main()
