import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    rows = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    order = sorted(range(len(rows)), key=lambda i: (0, rows[i][0]) if rows[i][0] <= rows[i][1] else (1, -rows[i][1]))
    best = None
    for skip in range(len(rows)):
        fried = soaked = 0
        for i in order:
            if i != skip:
                f, s = rows[i]
                fried += f
                if fried > soaked:
                    soaked = fried
                soaked += s
        if best is None or (soaked, skip + 1) < best:
            best = (soaked, skip + 1)
    print(*best)


main()
