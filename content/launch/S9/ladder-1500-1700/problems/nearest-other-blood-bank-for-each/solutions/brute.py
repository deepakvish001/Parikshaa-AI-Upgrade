import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    inf = 10**18
    dist = [[inf] * n for _ in range(n)]
    for i in range(n):
        dist[i][i] = 0
    for j in range(m):
        u, v, w = data[3 + 3 * j] - 1, data[4 + 3 * j] - 1, data[5 + 3 * j]
        dist[u][v] = dist[v][u] = min(dist[u][v], w)
    for x in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][x] + dist[x][j] < dist[i][j]:
                    dist[i][j] = dist[i][x] + dist[x][j]
    bank = [b - 1 for b in data[3 + 3 * m:]]
    out = []
    for b in bank:
        best = min(dist[b][c] for c in bank if c != b)
        out.append(best if best < inf else -1)
    print(*out)


main()
