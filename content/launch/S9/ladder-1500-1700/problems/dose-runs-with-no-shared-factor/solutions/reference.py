import sys


def count_runs(n, a):
    limit = max(a) + 1
    spf = list(range(limit))
    for p in range(int(limit ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, limit, p))
    last = {}
    start = 0
    total = 0
    for i in range(n):
        x = a[i]
        while x > 1:
            p = spf[x]
            while x % p == 0:
                x //= p
            if last.get(p, -1) >= start:
                start = last[p] + 1
            last[p] = i
        total += i - start + 1  # viz: run
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(count_runs(d[0], d[1:]))


main()
