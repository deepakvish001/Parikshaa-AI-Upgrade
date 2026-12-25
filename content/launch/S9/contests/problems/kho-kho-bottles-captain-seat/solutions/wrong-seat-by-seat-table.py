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

    ways = [0] * (2 * k + 2)
    ways[0] = 1
    for square in range(1, n + 1):
        nxt = ways[:]
        for used in range(2 * k + 1):
            if square != s:
                nxt[used + 1] = (nxt[used + 1] + ways[used]) % mod
            else:
                nxt[used] = 0
        if square == s:
            nxt = [0] * (2 * k + 2)
            for used in range(1, 2 * k + 1, 2):
                nxt[used + 1] = ways[used]
        ways = nxt
    return ways[2 * k + 1]


def main():
    n, k, s = map(int, sys.stdin.read().split())
    print(count_plans(n, k, s))


main()
