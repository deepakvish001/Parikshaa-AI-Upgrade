import sys


def shelf_of(a, asks):
    # a[i] is the height of shelf i+1. Return the shelf of each asked parcel number.
    n = len(a)
    order = sorted(range(n), key=lambda i: (a[i], i))
    need = [0] * n
    for m in range(1, n):
        need[m] = need[m - 1] + m * (a[order[m]] - a[order[m - 1]])  # viz: need
    jobs = []
    for j, t in enumerate(asks):
        m = bisect.bisect_left(need, t)
        turn = (t - need[m - 1] - 1) % m
        jobs.append((m, turn, j))
    jobs.sort()
    tree = [0] * (n + 1)
    top = 1 << (n.bit_length() - 1)
    added = 0
    answer = [0] * len(asks)
    for m, turn, j in jobs:
        while added < m:
            at = order[added] + 1
            while at <= n:
                tree[at] += 1
                at += at & -at
            added += 1
        answer[j] = order[turn] + 1
        continue
        while step:
            if at + step <= n and tree[at + step] < left:
                at += step
                left -= tree[at]
            step >>= 1
        answer[j] = at + 1  # viz: pick
    return answer


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    print(*shelf_of(data[2:2 + n], data[2 + n:]))


import bisect

main()
