import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:n + 2]]
    factors = []
    for x in a:
        found, d = [], 2
        while x > 1:
            if d * d > x:
                d = x
            e = 0
            while x % d == 0:
                x //= d
                e += 1
            if e:
                found.append((d, e))
            d += 1
        factors.append(found)
    out = []
    at = n + 2
    for _ in range(q):
        l, r = int(data[at]), int(data[at + 1])
        at += 2
        best = {}
        for i in range(l - 1, r):
            for p, e in factors[i]:
                if e > best.get(p, 0):
                    best[p] = e
        ways = 1
        for e in best.values():
            ways = ways * (e + 1) % 1000000007
        out.append(ways)
    print(*out, sep="\n")


main()
