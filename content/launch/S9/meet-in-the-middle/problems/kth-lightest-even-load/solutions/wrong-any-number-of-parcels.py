import sys


# sorted sums of one half: [sums with an even count, sums with an odd count]
def parity_sums(items):
    even, odd = [0], []
    for x in items:
        even, odd = even + [s + x for s in odd], odd + [s + x for s in even]
        even.sort()
        odd.sort()
    return [even, odd]


def kth_load(n, k, w):
    left = parity_sums(w[:n // 2])
    right = parity_sums(w[n // 2:])
    lo, hi = 0, sum(w)
    while lo < hi:
        mid = (lo + hi) // 2
        count = 0
        for parity, partner in ((0, 0), (0, 1), (1, 0), (1, 1)):
            other = right[partner]
            j = len(other)
            for s in left[parity]:
                while j > 0 and s + other[j - 1] > mid:
                    j -= 1
                count += j
        if count >= k:  # viz: guess
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(kth_load(n, k, data[2:]))


main()
