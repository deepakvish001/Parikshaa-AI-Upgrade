import sys


def count_orders(n, wins):
    M = 1000000007
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % M
    inverse = [1] * (n + 1)
    inverse[n] = pow(fact[n], M - 2, M)
    for i in range(n, 0, -1):
        inverse[i - 1] = inverse[i] * i % M
    ways = [0] * (n + 2)
    ways[n + 1] = 1
    reach, forced = 1, n + 1
    for p in range(n, 0, -1):
        w = wins[p - 1]
        if w == -1:
            factor, total = 1, 0
            for q in range(p + 1, forced + 1):
                total = (total + ways[q] * factor) % M
                factor = factor * (q - 1) % M
            ways[p] = total
        else:
            q = p + w if p > 1 else w + 2
            if p < q <= forced:
                ways[p] = ways[q] * fact[q - 2] % M * inverse[p - 1] % M
        if w > 0:
            reach, forced = ways[p], p
        else:
            reach = (reach * (p - 1) + ways[p]) % M  # viz: fold
    return ways[1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_orders(n, [int(x) for x in data[1:n + 1]]))


main()
