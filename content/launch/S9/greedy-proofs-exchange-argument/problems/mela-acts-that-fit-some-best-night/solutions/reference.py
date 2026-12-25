import sys


def best_programmes(s, e):
    n = len(s)
    ends, last = [], -1
    for i in sorted(range(n), key=lambda i: e[i]):
        if s[i] >= last:
            last = e[i]
            ends.append(last)
    starts, first = [], 10**10
    for i in sorted(range(n), key=lambda i: -s[i]):
        if e[i] <= first:
            first = s[i]
            starts.append(-first)
    size = len(ends)
    holders = [0] * (size + 1)
    some = 0
    for i in range(n):
        before = bisect.bisect_right(ends, s[i])
        after = bisect.bisect_right(starts, -e[i])
        if before + 1 + after == size:
            some += 1
            holders[before + 1] += 1  # viz: fits
    return size, some, holders.count(1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_programmes(data[1::2], data[2::2]))


import bisect

main()
