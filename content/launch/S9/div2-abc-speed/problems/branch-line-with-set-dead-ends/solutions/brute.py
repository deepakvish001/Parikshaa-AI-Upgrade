import sys


def main():
    from itertools import product
    n, D, L = map(int, sys.stdin.read().split())
    for code in product(range(1, n + 1), repeat=n - 2):
        degree = [1] * (n + 1)
        for v in code:
            degree[v] += 1
        if sum(1 for v in range(1, n + 1) if degree[v] == 1) != L:
            continue
        edges = []
        for v in code:
            leaf = min(u for u in range(1, n + 1) if degree[u] == 1)
            edges.append((leaf, v))
            degree[leaf] -= 1
            degree[v] -= 1
        last = [u for u in range(1, n + 1) if degree[u] == 1]
        edges.append((last[0], last[1]))
        far = [[n * 2] * (n + 1) for _ in range(n + 1)]
        for u in range(1, n + 1):
            far[u][u] = 0
        for u, v in edges:
            far[u][v] = far[v][u] = 1
        for m in range(1, n + 1):
            for u in range(1, n + 1):
                for v in range(1, n + 1):
                    far[u][v] = min(far[u][v], far[u][m] + far[m][v])
        if max(far[u][v] for u in range(1, n + 1) for v in range(1, n + 1)) == D:
            for u, v in edges:
                print(u, v)
            return
    print(-1)


main()
