import sys


def best_shift(n, T, l, r):
    # Donor i stays from l[i] to r[i]; the shift lasts T minutes. Return the best total.
    bends = []
    for i in range(n):
        bends.append((l[i] - T, 1))
        bends.append((r[i] - T, -1))
        bends.append((l[i], -1))
        bends.append((r[i], 1))
    best = 0
    for at, change in bends:
        s = max(at, 0)
        total = 0
        for i in range(n):
            x = min(r[i], s + T) - max(l[i], s)
            if x > 0:
                total += x
        best = max(best, total)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    l = data[2:2 * n + 2:2]
    r = data[3:2 * n + 3:2]
    print(best_shift(n, T, l, r))


main()
