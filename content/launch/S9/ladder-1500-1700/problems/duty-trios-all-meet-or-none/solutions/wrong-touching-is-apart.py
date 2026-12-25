import sys
from bisect import bisect_left, bisect_right


def fair_trios(n, l, r):
    starts = sorted(l)
    ends = sorted(r)
    mixed = 0
    for i in range(n):
        before = bisect_right(ends, l[i])
        after = n - bisect_left(starts, r[i])
        if l[i] == r[i]:
            before = bisect_left(ends, l[i])
        d = n - 1 - before - after
        mixed += d * (n - 1 - d)  # viz: driver
    return n * (n - 1) * (n - 2) // 6 - mixed // 2


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(fair_trios(n, d[1::2], d[2::2]))


main()
