import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    tickets = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    used = [False] * n
    sets = 0
    for i in range(n):
        if used[i]:
            continue
        for j in range(i + 1, n):
            if not used[j] and tickets[j] == (tickets[i][1], tickets[i][0]):
                used[i] = used[j] = True
                sets += 1
                break
    print(sets)


main()
