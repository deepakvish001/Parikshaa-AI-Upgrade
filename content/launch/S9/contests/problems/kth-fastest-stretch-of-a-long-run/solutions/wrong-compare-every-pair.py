import sys


def kth_pace(n, k, d, t):
    lo, hi = 0.0, 1001.0
    for _ in range(32):
        mid = (lo + hi) / 2
        seen = [0.0]
        q = 0.0
        count = 0
        for length, time in zip(d, t):
            q += time - mid * length
            for earlier in seen:
                if earlier >= q:
                    count += 1
            insort(seen, q)
        if count >= k:  # viz: guess
            hi = mid
        else:
            lo = mid
    return hi


def main():
    data = list(map(int, sys.stdin.read().split()))
    print("%.6f" % kth_pace(data[0], data[1], data[2::2], data[3::2]))


from bisect import bisect_left, insort

main()
