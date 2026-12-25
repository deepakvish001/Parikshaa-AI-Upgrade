import sys
from itertools import permutations


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, a = data[0], data[1:]
    mod = 1000000007
    total = orders = 0
    if n <= 8:
        for order in permutations(a):
            longest = 0
            for x in order:
                if x > longest:
                    total += x
                    longest = x
            orders += 1
    else:
        for x in a:
            at_least = sum(1 for y in a if y >= x)
            total += x * pow(at_least, mod - 2, mod)
        orders = 1
    print(total % mod * pow(orders, mod - 2, mod) % mod)


main()
