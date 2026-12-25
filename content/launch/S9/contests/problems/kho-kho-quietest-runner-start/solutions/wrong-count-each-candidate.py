import sys


def quiet_start(watches, D):
    starts = sorted(s - r for l, r, s, e in watches)
    frees = sorted(e - l + 1 for l, r, s, e in watches)
    best, delay = len(watches) + 1, 0
    for d in [0] + frees:
        if d < 0 or d > D:
            continue
        tags = 0
        for l, r, s, e in watches:
            if s - r <= d <= e - l:
                tags += 1
        if tags < best:
            best, delay = tags, d
    return best, delay


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    watches = [data[2 + 4 * i: 6 + 4 * i] for i in range(n)]
    print(*quiet_start(watches, limit))


main()
