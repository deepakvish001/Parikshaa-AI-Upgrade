import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    red = {(data[2 + 2 * t], data[3 + 2 * t]) for t in range(k)}
    ways = [[0] * (n + 1) for _ in range(n + 1)]
    ways[0][0] = 1
    for i in range(n + 1):
        for j in range(i + 1):
            if (i, j) != (0, 0) and (i, j) not in red:
                before = ways[i - 1][j] if i > j else 0
                if j > 0:
                    before += ways[i][j - 1]
                ways[i][j] = before % 1000000007
    print(ways[n][n])


main()
