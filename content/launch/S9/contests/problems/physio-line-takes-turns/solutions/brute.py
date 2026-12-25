import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    people = [(x, 0) for x in data[2:2 + n]] + [(x, 1) for x in data[2 + n:]]
    best = -1
    for order in itertools.permutations(people):
        if any(order[i][1] == order[i + 1][1] for i in range(len(order) - 1)):
            continue
        clock = total = 0
        for x, _ in order:
            clock += x
            total += clock
        if best < 0 or total < best:
            best = total
    print(best)


import itertools
main()
