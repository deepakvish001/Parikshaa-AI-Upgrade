import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, a, b, q = data[:4]
    mod = 1000000007
    x = a * pow(b, mod - 2, mod) % mod
    y = (1 - x) % mod
    if n <= 300:
        ways = [1]
        for _ in range(n):
            nxt = [0] * (len(ways) + 1)
            for i, p in enumerate(ways):
                nxt[i] = (nxt[i] + p * y) % mod
                nxt[i + 1] = (nxt[i + 1] + p * x) % mod
            ways = nxt
    else:
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i % mod
        ways = [fact[n] * pow(fact[i] * fact[n - i], mod - 2, mod) % mod * pow(x, i, mod) % mod * pow(y, n - i, mod) % mod for i in range(n + 1)]
    for j in range(q):
        l, r = data[4 + 2 * j], data[5 + 2 * j]
        total = 0
        for i in range(l, r + 1):
            total += ways[i]
        print(total % mod)


main()
