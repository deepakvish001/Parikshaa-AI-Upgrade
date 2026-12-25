import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) - 1 for x in data[2:n + 2]]
    f = [int(x) for x in data[n + 2:]]
    out = []
    for i in range(n):
        at, total = i, 0
        for night in range(k):
            at = p[at]
            total += f[at]
        out.append(total)
    print(*out)


main()
