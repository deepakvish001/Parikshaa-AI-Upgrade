import sys


def best_score(n, a):
    # Return the largest gcd(a[i], a[j]) * (j - i) over pairs i < j.
    top = max(a)
    first = [n] * (top + 1)
    last = [-1] * (top + 1)
    for i in range(n - 1, -1, -1):
        first[a[i]] = i
    for i in range(n):
        last[a[i]] = i
    from math import gcd
    best = 0
    for i in range(n):
        best = max(best, gcd(a[0], a[i]) * i, gcd(a[-1], a[i]) * (n - 1 - i))
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:n + 1]]
    print(best_score(n, a))


main()
