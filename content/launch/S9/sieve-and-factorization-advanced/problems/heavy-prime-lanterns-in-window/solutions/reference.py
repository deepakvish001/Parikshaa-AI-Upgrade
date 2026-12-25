import sys


def heavy_count(L, R):
    # Return the number of heavy x with L <= x <= R.
    from math import isqrt
    limit = isqrt(R)
    flag = bytearray([1]) * (limit + 1)
    size = R - L + 1
    rest = list(range(L, R + 1))
    largest = [0] * size
    for p in range(2, limit + 1):
        if not flag[p]:
            continue
        flag[p * p::p] = bytes(len(range(p * p, limit + 1, p)))
        for i in range(-L % p, size, p):
            largest[i] = p  # viz: mark
            while rest[i] % p == 0:
                rest[i] //= p
    total = 0
    for i in range(size):
        x = L + i
        top = rest[i] if rest[i] > 1 else largest[i]
        if top * top > x:  # viz: judge
            total += 1
    return total


def main():
    L, R = map(int, sys.stdin.read().split())
    print(heavy_count(L, R))


main()
