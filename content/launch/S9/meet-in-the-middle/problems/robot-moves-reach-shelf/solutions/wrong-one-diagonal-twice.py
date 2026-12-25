import sys


def subset_sums(items):
    sums = [0]
    for x in items:
        sums += [s + x for s in sums]
    return sums


def count_plans(n, X, Y, d):
    whole = sum(d)
    left = subset_sums(d[:n // 2])
    seen = {}
    for s in subset_sums(d[n // 2:]):
        seen[s] = seen.get(s, 0) + 1
    ways = []
    for target in (X + Y, X + Y):
        found = 0
        if abs(target) <= whole and (whole + target) % 2 == 0:
            need = (whole + target) // 2
            for s in left:
                found += seen.get(need - s, 0)  # viz: look
        ways.append(found)  # viz: axis
    return ways[0] * ways[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[0], data[1], data[2]
    print(count_plans(n, X, Y, data[3:]))


main()
