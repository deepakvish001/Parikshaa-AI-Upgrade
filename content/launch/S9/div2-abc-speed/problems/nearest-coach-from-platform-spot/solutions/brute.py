import sys


def main():
    n, size, gap, s, x = map(int, sys.stdin.read().split())
    best = None
    for i in range(1, n + 1):
        left = s + (i - 1) * (size + gap)
        right = left + size
        away = max(left - x, x - right, 0)
        if best is None or away < best[0]:
            best = (away, i)
    print(best[1], best[0])


main()
