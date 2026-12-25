import sys


def main():
    data = sys.stdin.read().split()
    n, c, t = int(data[0]), int(data[1]), int(data[2])
    v = [int(x) for x in data[3:3 + n]]
    g = [int(x) for x in data[3 + n:]]

    def go(i, space, mark):
        if space > c:
            return 0
        if i == n:
            return 1 if mark == t else 0
        return go(i + 1, space, mark) + go(i + 1, space + v[i], mark ^ g[i])

    print(go(0, 0, 0))


main()
