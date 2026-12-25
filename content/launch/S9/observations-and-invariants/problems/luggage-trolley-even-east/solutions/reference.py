import sys


def trolley_mark(x, n):
    # Return the mark after n seconds.
    v = x + (4 if x % 2 == 0 else -4) * (n // 4)
    for i in range(n - n % 4 + 1, n + 1):
        v = v + i * i if v % 2 == 0 else v - i * i  # viz: tail
    return v


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(trolley_mark(data[1 + 2 * k], data[2 + 2 * k]))


main()
