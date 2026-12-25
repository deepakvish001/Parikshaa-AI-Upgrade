import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    p = d[1:n + 1]
    first = d[n + 1:2 * n + 1]
    now = first[:]
    t = 0
    while True:
        moved = [0] * n
        for i in range(n):
            moved[p[i] - 1] = now[i]
        now = moved
        t += 1
        if now == first:
            break
    print(t % 1000000007)


main()
