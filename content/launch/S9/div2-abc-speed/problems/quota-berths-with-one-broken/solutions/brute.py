import sys


def main():
    from itertools import combinations
    n, k, s, b = map(int, sys.stdin.read().split())
    working = [v for v in range(1, n + 1) if v != b]
    for chosen in combinations(working, k):
        if sum(chosen) == s:
            print(*chosen)
            return
    print(-1)


main()
