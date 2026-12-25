import sys


def best_shift(n, T, l, r):
    # Donor i stays from l[i] to r[i]; the shift lasts T minutes. Return the best total.
    bends = []
    for i in range(n):
        bends.append((l[i] - T, 1))
        bends.append((r[i] - T, -1))
        bends.append((l[i], -1))
        bends.append((r[i], 1))
    bends.sort()
    value = slope = best = 0
    last = bends[0][0]
    starts = set(l)
    for at, change in bends:
        value += slope * (at - last)  # viz: bend
        if at in starts:
            best = max(best, value)
        slope += change
        last = at
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    l = data[2:2 * n + 2:2]
    r = data[3:2 * n + 3:2]
    print(best_shift(n, T, l, r))


main()
