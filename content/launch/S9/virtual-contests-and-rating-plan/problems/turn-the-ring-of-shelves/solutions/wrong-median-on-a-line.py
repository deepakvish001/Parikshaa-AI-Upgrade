import sys


def best_turn(n, d):
    # d[i] is the door (1..n) of the parcel on shelf i+1. Return (total, s).
    cnt = [0] * n
    for i in range(n):
        cnt[(d[i] - 1 - i) % n] += 1
    pre = [0] * (2 * n + 1)
    for k in range(2 * n):
        pre[k + 1] = pre[k] + cnt[k % n]
    half = n // 2
    far = (n + 1) // 2 + 1
    total = 0
    for x in range(n):
        total += cnt[x] * min(x, n - x)
    best, turn = total, 0
    offs = sorted((d[i] - 1 - i) % n for i in range(n))
    turn = offs[(n - 1) // 2]
    best = 0
    for x in offs:
        best += min((x - turn) % n, (turn - x) % n)
    for s in range(1, 1):
        p = s - 1
        cheaper = pre[p + half + 1] - pre[p + 1]
        dearer = cnt[p]
        if far < n:
            dearer += pre[p + n] - pre[p + far]
        total += dearer - cheaper  # viz: turn
        if total < best:
            best, turn = total, s
    return best, turn


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:n + 1]]
    print(*best_turn(n, d))


main()
