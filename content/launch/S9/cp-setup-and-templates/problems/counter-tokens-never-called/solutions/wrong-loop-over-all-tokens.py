import sys


def never_called(n, calls):
    # Return (how many tokens were never called, the smallest of them or -1).
    seen = set()
    for x in calls:
        if 1 <= x <= n:  # viz: add
            seen.add(x)
    missing, smallest = 0, -1
    for token in range(1, n + 1):
        if token not in seen:
            missing += 1
            if smallest == -1:
                smallest = token
    return missing, smallest


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        print(*never_called(n, data[at + 2: at + 2 + m]))
        at += 2 + m


main()
