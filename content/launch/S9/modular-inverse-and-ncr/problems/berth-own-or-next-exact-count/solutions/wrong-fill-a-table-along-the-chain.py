import sys


def count_close(n, k):
    mod = 1000000007
    size = 2 * n
    fact = [1] * (size + 1)
    for i in range(1, size + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (size + 1)
    inv[size] = pow(fact[size], mod - 2, mod)
    for i in range(size, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    before, last = [1] + [0] * n, [1] + [0] * n
    for _ in range(2 * n - 1):
        before, last = last, [last[0]] + [(last[c] + before[c - 1]) % mod for c in range(1, n + 1)]
    total = 0
    for j in range(k, n + 1):
        chains = fact[2 * n - j] * inv[j] % mod * inv[2 * n - 2 * j] % mod
        pick = fact[j] * inv[k] % mod * inv[j - k] % mod
        term = chains * fact[n - j] % mod * pick % mod
        total = (total - term if (j - k) % 2 else total + term) % mod  # viz: fixed
    return total


def main():
    print(count_close(*map(int, sys.stdin.read().split())))


main()
