import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    duty = [(d[1 + 2 * i], d[2 + 2 * i]) for i in range(n)]
    knows = [[max(x[0], y[0]) <= min(x[1], y[1]) for y in duty] for x in duty]
    total = 0
    for i in range(n):
        for j in range(i):
            for k in range(j):
                if knows[i][j] == knows[i][k] == knows[j][k]:
                    total += 1
    print(total)


main()
