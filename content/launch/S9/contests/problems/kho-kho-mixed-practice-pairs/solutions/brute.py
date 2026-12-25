import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    players = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    total = 0
    for i in range(n):
        for j in range(i):
            if players[i][0] != players[j][0] and players[i][1] != players[j][1]:
                total += 1
    print(total)


main()
