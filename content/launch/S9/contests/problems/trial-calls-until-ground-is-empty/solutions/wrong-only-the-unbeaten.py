import sys


def expected_calls(n, x, y):
    # x, y: sprint and jump points. Return the expected number of calls modulo 998244353.
    mod = 998244353
    inv = [0, 1]
    for i in range(2, n + 1):
        inv.append((mod - (mod // i) * inv[mod % i]) % mod)
    top = 10**6
    tree = [0] * (top + 1)
    order = sorted(range(n), key=lambda i: -x[i])
    total = 0
    start = 0
    while start < n:
        end = start
        while end < n and x[order[end]] == x[order[start]]:
            at = top + 1 - y[order[end]]
            while at <= top:
                tree[at] += 1
                at += at & -at
            end += 1
        for i in order[start:end]:
            at, d = top + 1 - y[i], 0
            while at:
                d += tree[at]
                at &= at - 1
            total += inv[d] if d == 1 else 0
        start = end
    return total % mod


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1 : 2 * n + 1 : 2]]
    y = [int(v) for v in data[2 : 2 * n + 1 : 2]]
    print(expected_calls(n, x, y))


main()
