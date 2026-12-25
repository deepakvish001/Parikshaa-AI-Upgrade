import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    couriers = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    best, start = 0, 0
    for s in sorted({0} | {max(0, l - d + 1) for l, r in couriers}):
        met = 0
        for l, r in couriers:
            if min(r, s + d) - max(l, s) >= 1:
                met += 1
        if met > best:
            best, start = met, s
    print(best, start)


main()
