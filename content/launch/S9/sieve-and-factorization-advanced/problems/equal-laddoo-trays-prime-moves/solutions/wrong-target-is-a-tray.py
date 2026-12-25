import sys


def min_moves(n, a):
    # a[0..n-1] are the laddoo counts. Return the fewest moves.
    top = max(a)
    spf = list(range(top + 1))
    for p in range(int(top ** 0.5), 1, -1):
        spf[p * p::p] = [p] * len(range(p * p, top + 1, p))
    powers = {}
    for x in a:
        while x > 1:
            p = spf[x]
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            if p not in powers:
                powers[p] = []
            powers[p].append(e)  # viz: add
    def size(x):
        out = 0
        while x > 1:
            x //= spf[x]
            out += 1
        return out

    import math
    values = sorted(set(a))[:300]
    return min(sum(size(v // math.gcd(v, t)) + size(t // math.gcd(v, t)) for v in a) for t in values)
    for p in sorted(powers):
        row = sorted(powers[p])
        zeros = n - len(row)
        middle = 0 if n // 2 < zeros else row[n // 2 - zeros]
        moves += zeros * middle + sum(abs(e - middle) for e in row)  # viz: median
    return moves


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(min_moves(data[0], data[1:]))


main()
