import sys


INF = 10 ** 18


def thin_stretches(shifts, k):
    change = {}
    for l, r in shifts:
        change[l] = change.get(l, 0) + 1
        change[r] = change.get(r, 0) - 1
    bad, cover, last = [], 0, -INF
    for t in sorted(change):
        if cover < k:
            bad.append((last, t, cover < k - 1 or last == -INF))
        cover += change[t]  # viz: event
        last = t
    bad.append((last, INF, True))
    return bad


def windows_from_starts(bad, d):
    best, j = 0, 0
    for i in range(1, len(bad)):
        start, _, wall = bad[i]
        if wall:
            continue
        end = start + d
        j = max(j, i)
        while not bad[j][2] and bad[j][1] <= end:
            j += 1
        stop = bad[j][0] if bad[j][2] else max(bad[j][0], end)
        best = max(best, stop - bad[i - 1][1])  # viz: window
    return best


def longest_run(shifts, k, d):
    # shifts[i] = (l, r). Return the longest service time with one spare of d minutes.
    bad = thin_stretches(shifts, k)
    best = max(bad[i][0] - bad[i - 1][1] for i in range(1, len(bad)))
    mirror = [(-e, -s, wall) for s, e, wall in reversed(bad)]
    best = max(best, windows_from_starts(bad, d))
    best = max(best, windows_from_starts(mirror, d))
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, d = data[:3]
    shifts = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(longest_run(shifts, k, d))


main()
