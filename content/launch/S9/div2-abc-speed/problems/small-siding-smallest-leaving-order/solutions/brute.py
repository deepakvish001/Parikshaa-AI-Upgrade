import sys


def main():
    data = sys.stdin.read().split()
    n, c = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    best = [None]

    def go(i, inside, out):
        if len(out) == n:
            if best[0] is None or out < best[0]:
                best[0] = out
            return
        if i < n and len(inside) < c:
            go(i + 1, inside + [a[i]], out)
        if inside:
            go(i, inside[:-1], out + [inside[-1]])

    go(0, [], [])
    print(*best[0])


main()
