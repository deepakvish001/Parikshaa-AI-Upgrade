import sys


def smallest_float(a, b):
    order = sorted(range(len(a)), key=lambda i: (0, a[i]) if b[i] >= 0 else (1, -(a[i] + b[i])))
    change = start = 0
    for i in order:
        start = max(start, a[i] - change)
        change += b[i]  # viz: house
    return start


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_float(data[1::2], data[2::2]))


main()
