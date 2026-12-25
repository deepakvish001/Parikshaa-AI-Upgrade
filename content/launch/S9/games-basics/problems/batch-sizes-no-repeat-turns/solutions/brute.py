import sys


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    sizes = sorted(int(x) for x in data[2:2 + m])
    queries = [(int(data[2 + m + 2 * i]), int(data[3 + m + 2 * i])) for i in range(q)]
    top = max(n for n, _ in queries)
    win = {}
    for n in range(top + 1):
        for last in [0] + sizes:
            win[n, last] = any(s != last and s <= n and not win[n - s, s] for s in sizes)
    for n, last in queries:
        good = [s for s in sizes if s != last and s <= n and not win[n - s, s]]
        print(good[0] if good else -1)


main()
