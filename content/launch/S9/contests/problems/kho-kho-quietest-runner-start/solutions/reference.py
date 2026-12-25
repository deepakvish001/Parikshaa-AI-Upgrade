import sys


def quiet_start(watches, D):
    starts = sorted(s - r for l, r, s, e in watches)
    frees = sorted(e - l + 1 for l, r, s, e in watches)
    i = 0
    best, delay = len(watches) + 1, 0
    for j, d in enumerate([0] + frees):
        if d < 0 or d > D:
            continue
        while i < len(starts) and starts[i] <= d:
            i += 1
        done = j
        while done < len(frees) and frees[done] <= d:
            done += 1
        tags = i - done  # viz: try
        if tags < best:
            best, delay = tags, d
    return best, delay


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    watches = [data[2 + 4 * i: 6 + 4 * i] for i in range(n)]
    print(*quiet_start(watches, limit))


main()
