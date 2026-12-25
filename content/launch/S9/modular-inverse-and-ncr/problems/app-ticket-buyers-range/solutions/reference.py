import sys


def chances(n, a, b, lo, hi):
    # Return for every question the probability that the app users are in [lo[k], hi[k]], mod 1000000007.
    mod = 1000000007
    x = a * pow(b, mod - 2, mod) % mod
    y = (1 - x) % mod
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], mod - 2, mod)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    xs = [1] * (n + 1)
    ys = [1] * (n + 1)
    for i in range(1, n + 1):
        xs[i] = xs[i - 1] * x % mod
        ys[i] = ys[i - 1] * y % mod
    before = [0] * (n + 2)
    for i in range(n + 1):
        term = fact[n] * inv[i] % mod * inv[n - i] % mod * xs[i] % mod * ys[n - i] % mod
        before[i + 1] = (before[i] + term) % mod  # viz: term
    return [(before[r + 1] - before[l]) % mod for l, r in zip(lo, hi)]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, a, b, q = data[:4]
    print("\n".join(map(str, chances(n, a, b, data[4::2], data[5::2]))))


main()
