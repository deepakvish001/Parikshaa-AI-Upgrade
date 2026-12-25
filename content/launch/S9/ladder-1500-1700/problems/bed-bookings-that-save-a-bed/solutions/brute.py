import sys


def peak(items):
    events = sorted([(l, 1) for l, r in items] + [(r, -1) for l, r in items])
    cur = best = 0
    for _, d in events:
        cur += d
        best = max(best, cur)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    items = [(data[i], data[i + 1]) for i in range(1, 2 * data[0] + 1, 2)]
    whole = peak(items)
    print(whole, sum(peak(items[:i] + items[i + 1:]) < whole for i in range(len(items))))


main()
