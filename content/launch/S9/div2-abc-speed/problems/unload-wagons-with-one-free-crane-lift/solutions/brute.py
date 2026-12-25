import sys


def main():
    from itertools import permutations
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    wagons = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    best = None
    for order in permutations(range(n), n - 1):
        clock, total = 0, 0
        for i in order:
            clock += wagons[i][0]
            total += clock * wagons[i][1]
        if best is None or total < best:
            best = total
    print(best)


main()
