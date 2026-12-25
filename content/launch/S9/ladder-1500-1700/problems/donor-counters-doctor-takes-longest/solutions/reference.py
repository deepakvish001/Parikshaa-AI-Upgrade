import sys


def busiest_counter(n, k, t):
    # Cut t into at most k groups; a group costs its sum minus its largest value.
    low, high = 0, sum(t) - max(t)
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
