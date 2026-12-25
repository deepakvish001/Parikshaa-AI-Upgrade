import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parcels = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    for j in range(2 * n + 2, len(data), 2):
        a, b = data[j], data[j + 1]
        covered = 0
        upto = a - 1
        for l, r in sorted(parcels):
            lo, hi = max(l, upto + 1), min(r, b)
            if hi >= lo:
                covered += hi - lo + 1
                upto = hi
        print(b - a + 1 - covered)


main()
