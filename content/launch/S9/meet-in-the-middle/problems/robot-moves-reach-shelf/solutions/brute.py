import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, tx, ty = data[0], data[1], data[2]
    d = data[3:]

    def walk(i, x, y):
        if i == n:
            return 1 if x == tx and y == ty else 0
        s = d[i]
        return walk(i + 1, x + s, y) + walk(i + 1, x - s, y) + walk(i + 1, x, y + s) + walk(i + 1, x, y - s)

    print(walk(0, 0, 0))


main()
