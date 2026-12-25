import sys


def count_plans(n, k, s):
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
    for a in range(k):
        left = choose(s - 1, 2 * a + 1)
        right = choose(n - s, 2 * (k - 1 - a) + 1)
        total = (total + left * right) % mod  # viz: split
    return total


def main():
    n, k, s = map(int, sys.stdin.read().split())
    print(count_plans(n, k, s))


main()
