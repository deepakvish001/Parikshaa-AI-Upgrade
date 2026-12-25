import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    boys = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)]
    best = [0]

    def go(used, weight, cheer):
        for i, (w, s, v) in enumerate(boys):
            if used >> i & 1:
                continue
            best[0] = max(best[0], cheer + v)
            if weight <= s:
                go(used | 1 << i, weight + w, cheer + v)

    go(0, 0, 0)
    print(best[0])


main()
