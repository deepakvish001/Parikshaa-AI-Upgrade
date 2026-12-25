import sys


def main():
    L, R = map(int, sys.stdin.read().split())
    total = 0
    for x in range(L, R + 1):
        rest, p, largest = x, 2, 0
        while p * p <= rest:
            while rest % p == 0:
                rest //= p
                largest = p
            p += 1
        if rest > 1:
            largest = max(largest, rest)
        if largest * largest > x:
            total += 1
    print(total)


main()
