import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]

    def seconds(start, count):
        for k in range(count):
            d, s = data[start + 2 * k], data[start + 2 * k + 1]
            for _ in range(d):
                yield s

    gap, last, changes = 0, 0, 0
    for a, b in zip(seconds(2, n), seconds(2 + 2 * n, m)):
        gap += a - b
        if gap:
            now = 1 if gap > 0 else -1
            if last and now != last:
                changes += 1
            last = now
    print(changes)


main()
