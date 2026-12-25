import sys


def count_rows(a):
    # a[i] is the code of the i-th locker. Return the number of reachable rows modulo 1000000007.
    mod = 1000000007
    times = {}
    prefix = 0
    ways = 1
    repeats = 1
    for i in range(len(a) - 1):
        prefix ^= a[i]
        times[prefix] = times.get(prefix, 0) + 1
        ways = ways * (i + 1) % mod
        repeats = repeats * times[prefix] % mod  # viz: add
    return ways * pow(repeats, mod - 2, mod) % mod


def main():
    data = sys.stdin.read().split()
    print(count_rows([int(x) for x in data[1:]]))


main()
