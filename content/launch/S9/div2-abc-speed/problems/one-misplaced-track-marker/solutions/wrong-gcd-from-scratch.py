import sys


def main():
    from math import gcd
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:]]
    best = 0
    for skip in range(n):
        rest = x[:skip] + x[skip + 1:]
        g = 0
        for value in rest:
            g = gcd(g, abs(value - rest[0]))
        best = max(best, g)
    print(best)


main()
