import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    people = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    touch = []
    for a, b in people:
        mask = 0
        for j, (c, d) in enumerate(people):
            if max(a, c) <= min(b, d):
                mask |= 1 << j
        touch.append(mask)
    full = (1 << n) - 1
    covered = [0] * (1 << n)
    best = n
    for mask in range(1, 1 << n):
        low = (mask & -mask).bit_length() - 1
        covered[mask] = covered[mask & (mask - 1)] | touch[low]
        if covered[mask] == full:
            best = min(best, bin(mask).count("1"))
    print(best)


main()
