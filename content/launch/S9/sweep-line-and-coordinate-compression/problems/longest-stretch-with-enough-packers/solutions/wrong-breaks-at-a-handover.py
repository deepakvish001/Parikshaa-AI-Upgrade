import sys


def longest_stretch(shifts, k):
    # shifts is a list of (l, r). Return the longest time with at least k packers.
    events = sorted([(l, 1) for l, r in shifts] + [(r, -1) for l, r in shifts])
    best = inside = 0
    start = -1
    for minute, delta in events:
        inside += delta
        if inside >= k and start < 0:
            start = minute
        elif inside < k and start >= 0:
            best = max(best, minute - start)
            start = -1
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    shifts = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    print(longest_stretch(shifts, k))


main()
