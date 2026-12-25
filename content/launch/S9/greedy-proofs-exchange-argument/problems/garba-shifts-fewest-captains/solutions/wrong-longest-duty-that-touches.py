import sys


def fewest_captains(l, r):
    # volunteer i is on duty on [l[i], r[i]], both ends included
    n = len(l)
    by_start = sorted(range(n), key=l.__getitem__)
    order = sorted(range(n), key=r.__getitem__)
    at, far, reach, captains = 0, 0, 0, 0
    for k in range(n):
        j = order[k]  # viz: look
        if l[j] <= reach:
            continue
        best = max((i for i in range(n) if l[i] <= r[j] and r[i] >= l[j]), key=lambda i: r[i] - l[i])
        far = r[best]
        while at < 0:
            far = max(far, r[by_start[at]])
            at += 1
        reach, captains = far, captains + 1  # viz: pick
    return captains


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_captains(data[1::2], data[2::2]))


main()
