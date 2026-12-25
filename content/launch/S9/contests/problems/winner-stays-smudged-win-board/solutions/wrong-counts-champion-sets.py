import sys


def count_orders(n, wins):
    M = 1000000007
    fact = inverse = [1] * (n + 1)
    ways = [0] * (n + 2)
    ways[n + 1] = 1
    reach, forced = 1, n + 1
    for p in range(n, 0, -1):
        w = wins[p - 1]
        if w == -1:
            ways[p] = reach
        else:
            q = p + w if p > 1 else w + 2
            if p < q <= forced:
                ways[p] = ways[q] * fact[q - 2] % M * inverse[p - 1] % M
        if w > 0:
            reach, forced = ways[p], p
        else:
            reach = (reach + ways[p]) % M
    return ways[1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_orders(n, [int(x) for x in data[1:n + 1]]))


main()
