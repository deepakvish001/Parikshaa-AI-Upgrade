import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    jobs = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]
    best = None
    for order in itertools.permutations(jobs):
        now, worst = 0, 0
        for t, d, w in order:
            now += t
            worst = max(worst, w * (now - d))
        best = worst if best is None else min(best, worst)
    print(best)


import itertools

main()
