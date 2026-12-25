import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    v, t = data[2:2 + m], sorted(data[2 + m:])
    best = [10**18]

    def go(i, busy, total):
        if i == n:
            best[0] = min(best[0], total)
            return
        for j in range(m):
            busy[j] += v[j] * t[i]
            go(i + 1, busy, total + busy[j])
            busy[j] -= v[j] * t[i]

    go(0, [0] * m, 0)
    print(best[0])


main()
