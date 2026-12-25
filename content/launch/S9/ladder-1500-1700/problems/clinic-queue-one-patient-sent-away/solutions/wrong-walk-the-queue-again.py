import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    best = None
    for skip in range(n):
        now = 0
        for i in range(n):
            if i != skip:
                now = max(now, data[2 * i + 1]) + data[2 * i + 2]
        if best is None or now < best[0]:
            best = (now, skip + 1)
    print(*best)


main()
