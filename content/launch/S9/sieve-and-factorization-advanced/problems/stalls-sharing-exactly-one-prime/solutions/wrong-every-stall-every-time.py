import sys


def main():
    from math import gcd
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:n + 2]]
    out = []
    at = n + 2
    for _ in range(q):
        l, r, x = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        total = 0
        for i in range(l - 1, r):
            g = gcd(a[i], x)
            if g == 1:
                continue
            p = 2
            while g % p:
                p += 1
                if p * p > g:
                    p = g
            while g % p == 0:
                g //= p
            if g == 1:
                total += 1
        out.append(total)
    print(*out, sep="\n")


main()
