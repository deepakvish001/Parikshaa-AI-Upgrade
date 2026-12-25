import sys


TOP = 200005


def layouts(l, r, k, d):
    # One plan per index. Return the list of counts modulo 1000000007.
    mod = 1000000007
    fact = [1] * TOP
    for i in range(1, TOP):
        fact[i] = fact[i - 1] * i % mod
    inv = [1] * TOP
    inv[TOP - 1] = pow(fact[TOP - 1], mod - 2, mod)
    for i in range(TOP - 1, 0, -1):
        inv[i - 1] = inv[i] * i % mod

    def choose(x, y):
        if x < 0 or y > x:
            return 0
        return fact[x] * inv[y] % mod * inv[x - y] % mod

    answers = []
    for first, last, ac, gap in zip(l, r, k, d):
        shift = (ac - 1) * gap
        low, high = first - shift, last - shift
        answers.append((choose(high + 1, ac + 1) - choose(low, ac + 1)) % mod)  # viz: plan
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print("\n".join(map(str, layouts(data[1::4], data[2::4], data[3::4], data[4::4]))))


main()
