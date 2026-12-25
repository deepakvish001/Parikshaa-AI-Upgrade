import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    mod = 1000000007
    top = 100005
    fact = [1] * top
    for i in range(1, top):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * top
    inv[top - 1] = pow(fact[top - 1], mod - 2, mod)
    for i in range(top - 1, 0, -1):
        inv[i - 1] = inv[i] * i % mod
    for j in range(data[0]):
        l, r, k, d = data[1 + 4 * j:5 + 4 * j]
        total = 0
        for n in range(l, r + 1):
            if k == 0:
                total += 1
                continue
            m = n - (k - 1) * d
            if m >= k:
                total += fact[m] * inv[k] % mod * inv[m - k] % mod
        print(total % mod)


main()
