import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    items = [(data[i], data[i + 1]) for i in range(2, 2 * n + 2, 2)]
    best = 0
    for s in range(0, max(r for _, r in items) + 1):
        best = max(best, sum(max(0, min(r, s + t) - max(l, s)) for l, r in items))
    print(best)


main()
