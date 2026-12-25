import sys


def min_trips(a, k):
    # a[i] is the number of rolls at counter i. Return the number of trips, or -1.
    n, total = len(a), sum(a)
    low, high = min(a), max(a)
    if n == k:
        return 0 if low == high else -1
    first = max(high, (total - k * low + n - k - 1) // (n - k))
    final = high
    while final < first + k:
        if final >= first and (n * final - total) % k == 0:
            return (n * final - total) // k
        final += 1
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        print(min_trips(data[at + 2:at + 2 + n], k))
        at += 2 + n


main()
