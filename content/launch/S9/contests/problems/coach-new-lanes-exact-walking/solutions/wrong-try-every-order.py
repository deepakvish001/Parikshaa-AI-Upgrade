import sys


def main():
    n, s = map(int, sys.stdin.read().split())
    for p in itertools.permutations(range(1, n + 1)):
        if sum(abs(x - i - 1) for i, x in enumerate(p)) == s:
            print(*p)
            return
    print(-1)


import itertools
main()
