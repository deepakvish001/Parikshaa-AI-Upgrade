import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    b = [int(x) for x in data[2:2 + n]]
    edges = [(int(data[2 + n + 2 * j]) - 1, int(data[3 + n + 2 * j]) - 1) for j in range(m)]
    groups = [{i} for i in range(n)]
    for u, v in edges:
        first = next(g for g in groups if u in g)
        if v not in first:
            second = next(g for g in groups if v in g)
            groups.remove(second)
            first |= second
    stuck = 0
    for g in groups:
        rows = []
        for u, v in edges:
            if u in g:
                row = [0] * n
                row[u] += 1
                row[v] += 1
                rows.append(row)
        target = [b[i] if i in g else 0 for i in range(n)]
        for col in range(n):
            live = [row for row in rows if row[col]]
            while len(live) > 1:
                live.sort(key=lambda row: abs(row[col]))
                pivot = live[0]
                for row in live[1:]:
                    f = row[col] // pivot[col]
                    for k in range(n):
                        row[k] -= f * pivot[k]
                live = [row for row in live if row[col]]
            if live:
                pivot = live[0]
                if target[col] % pivot[col]:
                    break
                f = target[col] // pivot[col]
                target = [t - f * p for t, p in zip(target, pivot)]
                rows = [row for row in rows if row is not pivot]
        stuck += any(target)
    print(stuck)


main()
