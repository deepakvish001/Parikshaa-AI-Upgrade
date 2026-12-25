import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        calls = data[at + 2: at + 2 + m]
        at += 2 + m
        missing, smallest = 0, -1
        for token in range(1, n + 1):
            if token not in calls:
                missing += 1
                if smallest == -1:
                    smallest = token
        print(missing, smallest)


main()
