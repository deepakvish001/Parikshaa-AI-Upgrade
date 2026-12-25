import sys


def busiest_counter(n, k, t):
    # Cut t into at most k groups; a group costs its sum minus its largest value.
    low, high = max(t), sum(t)
    while low < high:
        mid = (low + high) // 2
        groups, total = 1, 0
        for x in t:
            if total + x > mid:
                groups += 1
                total = 0
            total += x
        if groups <= k:
            high = mid
        else:
            low = mid + 1
    worst, total, top = 0, 0, 0
    for x in t + [None]:
        if x is None or total + x > low:
            worst = max(worst, total - top)
            total = top = 0
        if x is not None:
            total += x
            top = max(top, x)
    return worst
    low, high = 0, 0
    while low < high:
        mid = (low + high) // 2
        groups, total, top = 1, 0, 0
        for x in t:
            total += x
            if x > top:
                top = x
            if total - top > mid:
                groups += 1
                total = top = x
        if groups <= k:  # viz: guess
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(busiest_counter(n, k, data[2:2 + n]))


main()
