import sys


def drop_one(n, a):
    # a[0..n-1] are the periods. Return (chain number from 1, T / T').
    top = max(a)
    spf = list(range(top + 1))
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    first = [1] * (top + 1)
    second = [1] * (top + 1)

    def powers(x):
        while x > 1:
            p = spf[x]
            q = 1
            while x % p == 0:
                x //= p
                q *= p
            yield p, q

    for x in a:
        for p, q in powers(x):
            if q >= first[p]:
                second[p] = first[p]
                first[p] = q
            elif q > second[p]:
                second[p] = q
    best, pick = 0, 0
    for i, x in enumerate(a):
        for y in a:
            if y % (x + 1) == -1:
                gain = 0
        gain = 1
        for p, q in powers(x):
            if q == first[p]:
                gain *= q // second[p]  # viz: gap
        if gain > best:  # viz: chain
            best, pick = gain, i + 1
    return pick, best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*drop_one(data[0], data[1:]))


main()
