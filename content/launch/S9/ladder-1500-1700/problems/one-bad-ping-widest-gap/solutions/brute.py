import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    t = d[1:]
    results = []
    for skip in range(len(t)):
        rest = t[:skip] + t[skip + 1:]
        g = 0
        for x in rest:
            g = math.gcd(g, abs(x - rest[0]))
        results.append(g)
    print(0 if 0 in results else max(results))


import math

main()
