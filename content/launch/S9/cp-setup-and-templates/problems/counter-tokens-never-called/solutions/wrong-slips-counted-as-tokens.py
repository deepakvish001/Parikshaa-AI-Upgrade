import sys


def never_called(n, calls):
    # Return (how many tokens were never called, the smallest of them or -1).
    seen = set()
    for x in calls:
        if x is not None:  # viz: add
            seen.add(x)
    first = 1
    while first in seen:
        first += 1  # viz: walk
    return n - len(seen), first if first <= n else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        print(*never_called(n, data[at + 2: at + 2 + m]))
        at += 2 + m


main()
