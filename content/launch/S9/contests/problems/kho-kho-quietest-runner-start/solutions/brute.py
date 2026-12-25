import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    watches = [data[2 + 4 * i: 6 + 4 * i] for i in range(n)]
    best = None
    for d in range(limit + 1):
        tags = 0
        for l, r, s, e in watches:
            if any(s <= x + d <= e for x in range(l, r + 1)):
                tags += 1
        if best is None or tags < best[0]:
            best = (tags, d)
    print(*best)


main()
