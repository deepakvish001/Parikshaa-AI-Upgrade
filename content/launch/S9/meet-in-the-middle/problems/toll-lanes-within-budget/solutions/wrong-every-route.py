import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w, budget = data[0], data[1], data[2]
    g = [data[3 + i * w:3 + (i + 1) * w] for i in range(h)]

    def walk(i, j, cost):
        cost += g[i][j]
        if i == h - 1 and j == w - 1:
            return 1 if cost <= budget else 0
        total = 0
        if i + 1 < h:
            total += walk(i + 1, j, cost)
        if j + 1 < w:
            total += walk(i, j + 1, cost)
        return total

    print(walk(0, 0, 0))


main()
