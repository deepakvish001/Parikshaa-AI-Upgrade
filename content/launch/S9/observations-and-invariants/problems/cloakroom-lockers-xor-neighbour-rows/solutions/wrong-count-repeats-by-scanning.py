import sys


def count_rows(a):
    # a[i] is the code of the i-th locker. Return the number of reachable rows modulo 1000000007.
    mod = 1000000007
    seen = []
    prefix = 0
    ways = 1
    repeats = 1
    for i in range(len(a) - 1):
        prefix ^= a[i]
        same = 1
        for old in seen:
            if old == prefix:
                same += 1
        seen.append(prefix)
        ways = ways * (i + 1) % mod
        repeats = repeats * same % mod
    return ways * pow(repeats, mod - 2, mod) % mod


def main():
    data = sys.stdin.read().split()
    print(count_rows([int(x) for x in data[1:]]))


main()
