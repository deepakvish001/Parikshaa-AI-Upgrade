import sys


def count_one(n, a, q, l, r, x):
    # Return, for each visitor, the stalls in [l, r] sharing exactly one prime with x.
    from bisect import bisect_left, bisect_right
    top = 100000
    spf = [0] * (top + 1)
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    cache = {}

    def terms(value):
        if value not in cache:
            found, rest = [(1, 0)], value
            while rest > 1:
                p = spf[rest] or rest
                while rest % p == 0:
                    rest //= p
                found += [(d * p, j + 1) for d, j in found]
            cache[value] = [(d, j if j % 2 else -j) for d, j in found[1:]]
        return cache[value]

    where = {}
    joins = {}
    for i, value in enumerate(a, 1):
        lists = joins.get(value)
        if lists is None:
            lists = joins[value] = [where.setdefault(d, []) for d, _ in terms(value)]
        for spots in lists:
            spots.append(i)
    from math import gcd
    by_value = {}
    for i, v in enumerate(a, 1):
        by_value.setdefault(v, []).append(i)
    answers = []
    for left, right, value in zip(l, r, x):
        total = 0
        divisors = set()
        for d in range(1, int(value ** 0.5) + 1):
            if value % d == 0:
                divisors.update((d, value // d))
        for g in divisors:
            if g == 1 or spf[g]:
                continue
            for m in range(g, top + 1, g):
                if m in by_value and gcd(m, value) == g:
                    spots = by_value[m]
                    total += bisect_right(spots, right) - bisect_left(spots, left)
        answers.append(total)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:n + 2]]
    rest = [int(v) for v in data[n + 2:]]
    print(*count_one(n, a, q, rest[0::3], rest[1::3], rest[2::3]), sep="\n")


main()
