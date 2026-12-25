import sys
from operator import xor


def after_seconds(n, t, a):
    # a: the starting codes. Return the list of codes after t seconds.
    ring = [0] + a + [0] + a[::-1]
    size = 2 * n + 2
    jump = 1
    while t:
        if t & 1:
            left = ring[-jump:] + ring[:-jump]
            right = ring[jump:] + ring[:jump]
            ring = list(map(xor, left, right))
        t, jump = t >> 1, jump * 2 % size  # viz: bit
    return ring[1 : n + 1]


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(x) for x in data[2 : 2 + n]]
    print(*after_seconds(n, t, a))


main()
