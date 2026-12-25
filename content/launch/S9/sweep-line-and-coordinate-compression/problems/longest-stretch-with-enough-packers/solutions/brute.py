import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    shifts = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    cuts = sorted({x for s in shifts for x in s})
    best = run = 0
    for a, b in zip(cuts, cuts[1:]):
        inside = 0
        for l, r in shifts:
            if l <= a and b <= r:
                inside += 1
        run = run + b - a if inside >= k else 0
        best = max(best, run)
    print(best)


main()
