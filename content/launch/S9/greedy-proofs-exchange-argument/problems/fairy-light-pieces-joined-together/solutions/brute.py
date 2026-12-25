import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, d = data[0], data[1], data[2]

    @functools.lru_cache(maxsize=None)
    def best(items):
        if len(items) == 1:
            return items[0]
        result = 10**18
        for size in range(2, min(k, len(items)) + 1):
            for group in itertools.combinations(range(len(items)), size):
                rest = [x for i, x in enumerate(items) if i not in group]
                rest.append(max(items[i] for i in group) + d)
                result = min(result, best(tuple(sorted(rest))))
        return result

    print(best(tuple(sorted(data[3:3 + n]))))


import functools
import itertools

main()
