import sys


def count_queues(a, b, s, c):
    if not 0 <= s + a - b <= c:
        return 0
    mod = 1000000007
    n = a + b
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    step = c + 2
    total = 0
    for first, sign in ((a, 1), (b - s - 1, -1)):
        picks = [a] if sign == 1 else [b - s - 1, a - (c - s) - 1]
        for r in [x for x in picks if 0 <= x <= n]:
            term = fact[n] * inv[r] % mod * inv[n - r] % mod
            total = (total + sign * term) % mod  # viz: image
    return total


def main():
    print(count_queues(*map(int, sys.stdin.read().split())))


main()
