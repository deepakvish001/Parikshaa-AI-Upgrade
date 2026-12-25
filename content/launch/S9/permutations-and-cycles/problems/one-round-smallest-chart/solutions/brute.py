import sys


def rounds(chart):
    seen = set()
    total = 0
    for start in range(len(chart)):
        if start not in seen:
            total += 1
            at = start
            while at not in seen:
                seen.add(at)
                at = chart[at] - 1
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    level = {tuple(d[1:n + 1])}
    for _ in range(rounds(tuple(d[1:n + 1])) - 1):
        nxt = set()
        for chart in level:
            have = rounds(chart)
            for i in range(n):
                for j in range(i + 1, n):
                    other = list(chart)
                    other[i], other[j] = other[j], other[i]
                    if rounds(other) == have - 1:
                        nxt.add(tuple(other))
        level = nxt
    print(*min(level))


main()
