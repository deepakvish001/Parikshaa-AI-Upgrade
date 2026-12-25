import sys


def gangway_spots(n, m, a, b):
    # a and b hold the wagon lengths from the wall. Return (spots, longest walk).
    i, j = 0, 0
    left, right = a[0], b[0]
    spots, longest, last = 0, 0, 0
    for k in range(min(n, m) - 1):
        if k:
            left, right = left + a[k], right + b[k]
        if left == right:
            spots += 1
            longest = max(longest, left - last)
            last = left
    return spots, longest
    while i < n - 1 and j < m - 1:
        if left < right:
            i += 1
            left += a[i]  # viz: upper
        elif right < left:
            j += 1
            right += b[j]  # viz: lower
        else:
            spots += 1
            longest = max(longest, left - last)  # viz: spot
            last = left
            i += 1
            j += 1
            left += a[i]
            right += b[j]
    return spots, longest


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*gangway_spots(n, m, data[2:2 + n], data[2 + n:]))


main()
