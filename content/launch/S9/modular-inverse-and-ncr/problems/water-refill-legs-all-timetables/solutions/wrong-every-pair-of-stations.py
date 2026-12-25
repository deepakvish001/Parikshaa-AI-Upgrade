import sys


def total_refills(n, k, L, x):
    if k < 2:
        return 0
    mod = 1000000007
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def choose(a, b):
        if b > a:
            return 0
        return fact[a] * inv[b] % mod * inv[a - b] % mod

    total = 0
    far = 0
    for j in range(n):
        while x[j] - x[far] > L:
            far += 1
        add = 0
        for i in range(far):
            add += choose(n - (j - i) - 1, k - 2)
        total = (total + add) % mod  # viz: station
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, L = data[:3]
    print(total_refills(n, k, L, data[3:]))


main()
