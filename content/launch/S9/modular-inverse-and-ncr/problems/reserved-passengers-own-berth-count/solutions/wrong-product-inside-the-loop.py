import sys


def count_seatings(n, b, m, k):
    mod = 1000000007
    fact = [1] * (b + 1)
    for i in range(1, b + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (b + 1)
    inv[b] = pow(fact[b], mod - 2, mod)
    for i in range(b, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    rest = m - k
    total = 0
    for i in range(rest + 1):
        ways = fact[rest] * inv[i] % mod * inv[rest - i] % mod
        term = ways
        for x in range(b - n + 1, b - k - i + 1):
            term = term * x % mod
        term = term * fact[b - n] % mod
        total = (total - term if i % 2 else total + term) % mod  # viz: term
    choose = fact[m] * inv[k] % mod * inv[rest] % mod
    return choose * total % mod * inv[b - n] % mod


def main():
    n, b, m, k = map(int, sys.stdin.read().split())
    print(count_seatings(n, b, m, k))


main()
