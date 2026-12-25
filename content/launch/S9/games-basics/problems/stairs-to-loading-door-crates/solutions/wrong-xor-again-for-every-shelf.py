import sys


def winning_shift(d, a):
    # a[0] is shelf 1. Return (shelf, count), or (-1, -1).
    total = 0
    for i in range(d, len(a)):
        if (i // d) % 2 == 1:
            total ^= a[i]  # viz: odd
    if total == 0:
        return -1, -1
    for i in range(d, len(a)):
        total = 0
        for j in range(d, len(a)):
            if (j // d) % 2 == 1:
                total ^= a[j]
        if (i // d) % 2 == 1:
            count = a[i] - (a[i] ^ total)
        else:
            count = (a[i - d] ^ total) - a[i - d]
        if 0 < count <= a[i]:  # viz: test
            return i + 1, count
    return -1, -1


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    shelf, count = winning_shift(d, [int(x) for x in data[2:2 + n]])
    if shelf < 0:
        print(-1)
    else:
        print(shelf, count)


main()
