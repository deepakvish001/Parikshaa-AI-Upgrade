import sys
import math


def primes_in(x):
    total, p = 0, 2
    while x > 1:
        if x % p == 0:
            x //= p
            total += 1
        else:
            p += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    full = 1
    for v in a:
        full = full * v // math.gcd(full, v)
    best = None
    for target in range(1, full + 1):
        if full % target:
            continue
        moves = 0
        for v in a:
            g = math.gcd(v, target)
            moves += primes_in(v // g) + primes_in(target // g)
        if best is None or moves < best:
            best = moves
    print(best)


main()
