import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    best = 10**18
    for order in itertools.permutations(rows):
        change = start = 0
        for a, b in order:
            start = max(start, a - change)
            change += b
        best = min(best, start)
    print(best)


import itertools

main()
