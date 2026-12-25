import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    orders = sorted((data[i], data[i + 1], data[i + 2]) for i in range(2, 3 * n + 2, 3))
    best = [n]

    def go(i, counters):
        if len(counters) >= best[0]:
            return
        if i == n:
            best[0] = len(counters)
            return
        s, e, g = orders[i]
        for j, (end, kind) in enumerate(counters):
            if s >= end + (0 if kind == g else c):
                go(i + 1, counters[:j] + [(e, g)] + counters[j + 1:])
        go(i + 1, counters + [(e, g)])

    go(0, [])
    print(best[0])


main()
