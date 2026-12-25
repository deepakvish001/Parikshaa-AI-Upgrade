import sys


def earliest_close(n, a, d):
    # Patient i arrives at a[i] and needs d[i] minutes. Return (minute, patient from 1).
    value = [0] * n
    rest = 0
    for i in range(n - 1, -1, -1):
        rest += d[i]
        value[i] = a[i] + rest
    after = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        after[i] = max(after[i + 1], value[i])
    best, who = 10**18, 0
    before = -(10**18)
    for j in range(n):
        close = max(before - d[j], after[j + 1])  # viz: try
        if close < best:
            best, who = close, j + 1
        before = max(before, value[j])
    return best, who


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:2 * n + 1:2]
    d = data[2:2 * n + 2:2]
    print(*earliest_close(n, a, d))


main()
