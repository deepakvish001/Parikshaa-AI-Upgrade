import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    best = 0
    for cuts in combinations(range(1, n), k - 1):
        ends = (0,) + cuts + (n,)
        seal = (1 << 30) - 1
        for l, r in zip(ends, ends[1:]):
            code = 0
            for x in a[l:r]:
                code ^= x
            seal &= code
        best = max(best, seal)
    print(best)


main()
