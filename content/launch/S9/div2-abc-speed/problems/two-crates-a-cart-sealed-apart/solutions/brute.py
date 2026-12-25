import sys


def main():
    from functools import lru_cache
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    sealed = [int(x) for x in data[2 + n:]]

    @lru_cache(maxsize=None)
    def best(left):
        if left == 0:
            return 0
        first = (left & -left).bit_length() - 1
        rest = left & ~(1 << first)
        result = 1 + best(rest)
        for j in range(n):
            if rest >> j & 1 and w[first] + w[j] <= W and not (sealed[first] and sealed[j]):
                result = min(result, 1 + best(rest & ~(1 << j)))
        return result

    print(best((1 << n) - 1))


main()
