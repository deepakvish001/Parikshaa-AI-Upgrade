import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parcels = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    cuts = sorted({p[1] for p in parcels} | {p[2] for p in parcels})
    total = 0
    for a, b in zip(cuts, cuts[1:]):
        firms = {f for f, l, r in parcels if l <= a and r >= b}
        if len(firms) >= k:
            total += b - a
    print(total)


main()
