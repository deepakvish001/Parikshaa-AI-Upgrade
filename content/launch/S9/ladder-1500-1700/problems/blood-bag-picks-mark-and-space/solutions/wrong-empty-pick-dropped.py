import sys
from bisect import bisect_right


def picks(v, g):
    found = [(0, 0)]
    for size, mark in zip(v, g):
        found += [(x ^ mark, s + size) for x, s in found]
    return found


def count_picks(n, C, T, v, g):
    # Return the number of accepted picks.
    half = n // 2
    group = {}
    for x, s in picks(v[half:], g[half:]):
        group.setdefault(x, []).append(s)
    for spaces in group.values():
        spaces.sort()
    total = -(T == 0)
    for x, s in picks(v[:half], g[:half]):
        spaces = group.get(T ^ x, [])
        total += bisect_right(spaces, C - s)  # viz: join
    return total


def main():
    data = sys.stdin.read().split()
    n, C, T = int(data[0]), int(data[1]), int(data[2])
    v = [int(x) for x in data[3:3 + n]]
    g = [int(x) for x in data[3 + n:]]
    print(count_picks(n, C, T, v, g))


main()
