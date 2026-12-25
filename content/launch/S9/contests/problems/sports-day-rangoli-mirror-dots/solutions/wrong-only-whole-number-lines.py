import sys


def dots_to_add(n, x, y):
    # Dot i is at (x[i], y[i]), for i = 0..n-1. Return the fewest dots to add.
    rows = {}
    for i in range(n):
        rows.setdefault(y[i], []).append(x[i])
    count = {}
    for row in rows.values():
        for a in row:
            for b in row:
                count[a + b] = count.get(a + b, 0) + 1  # viz: pair
    return n - max(v for s, v in count.items() if s % 2 == 0)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:2 * n + 1:2]]
    y = [int(v) for v in data[2:2 * n + 2:2]]
    print(dots_to_add(n, x, y))


main()
