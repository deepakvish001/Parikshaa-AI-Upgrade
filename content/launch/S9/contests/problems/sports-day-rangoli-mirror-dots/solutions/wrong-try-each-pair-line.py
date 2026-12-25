import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    dots = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    best = n
    for ax, ay in dots:
        for bx, by in dots:
            if ay != by:
                continue
            missing = 0
            for x, y in dots:
                if (ax + bx - x, y) not in dots:
                    missing += 1
            best = min(best, missing)
    print(best)


main()
