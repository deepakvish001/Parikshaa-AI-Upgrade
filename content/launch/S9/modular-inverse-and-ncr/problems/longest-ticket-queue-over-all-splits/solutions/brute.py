import sys


def pictures(n, S):
    if n == 1:
        yield (S,)
        return
    for first in range(S + 1):
        for rest in pictures(n - 1, S - first):
            yield (first,) + rest


def main():
    n, S = map(int, sys.stdin.read().split())
    print(sum(max(p) for p in pictures(n, S)) % 1000000007)


main()
