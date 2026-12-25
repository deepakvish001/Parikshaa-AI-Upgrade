import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    best = None
    for skip in range(len(rows)):
        rest = rows[:skip] + rows[skip + 1:]
        for order in itertools.permutations(rest):
            fried = soaked = 0
            for f, s in order:
                fried += f
                soaked = max(soaked, fried) + s
            if best is None or (soaked, skip + 1) < best:
                best = (soaked, skip + 1)
    print(*best)


main()
