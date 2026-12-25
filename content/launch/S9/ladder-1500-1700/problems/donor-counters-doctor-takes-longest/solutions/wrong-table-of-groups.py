import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    t = data[2:2 + n]
    inf = 10**18
    best = [0] + [inf] * n
    answer = inf
    for _ in range(k):
        cur = [inf] * (n + 1)
        for i in range(1, n + 1):
            s = m = 0
            for j in range(i - 1, -1, -1):
                s += t[j]
                m = max(m, t[j])
                cur[i] = min(cur[i], max(best[j], s - m))
        best = cur
        answer = min(answer, best[n])
    print(answer)


main()
