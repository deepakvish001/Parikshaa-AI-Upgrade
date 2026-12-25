import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    drills = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best = None
    for chosen in itertools.permutations(drills, k):
        total = sum(v - d * t for t, (v, d) in enumerate(chosen))
        if best is None or total > best:
            best = total
    print(best)


import itertools
main()
