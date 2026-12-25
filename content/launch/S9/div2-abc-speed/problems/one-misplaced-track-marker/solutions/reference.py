import sys


def largest_gap(x):
    # Return the largest G that fits at least n - 1 posts.
    from math import gcd
    a = sorted(x)
    n = len(a)
    left = [0] * n
    right = [0] * n
    for i in range(1, n):
        left[i] = gcd(left[i - 1], a[i] - a[i - 1])
    for i in range(n - 2, -1, -1):
        right[i] = gcd(right[i + 1], a[i + 1] - a[i])
    best = 0
    for i in range(n):
        if i == 0:
            g = right[1]
        elif i == n - 1:
            g = left[n - 2]
        else:
            g = gcd(gcd(left[i - 1], right[i + 1]), a[i + 1] - a[i - 1])
        best = max(best, g)  # viz: drop
    return best


def main():
    data = sys.stdin.read().split()
    print(largest_gap([int(v) for v in data[1:]]))


main()
