import sys


def total_longest(n, S):
    mod = 1000000007
    size = n + S
    fact = [1] * (size + 1)
    for i in range(1, size + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (size + 1)
    inv[size] = pow(fact[size], mod - 2, mod)
    for i in range(size, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    base = inv[n - 1]
    free = [fact[r + n - 1] * inv[r] % mod * base % mod for r in range(S + 1)]
    total = 0
    for j in range(1, min(2, n, S) + 1):
        ways = fact[n] * inv[j] % mod * inv[n - j] % mod
        inside = sum(free[S - j::-j]) % mod
        total = (total + (ways if j % 2 else -ways) * inside) % mod  # viz: counters
    return total


def main():
    n, S = map(int, sys.stdin.read().split())
    print(total_longest(n, S))


main()
