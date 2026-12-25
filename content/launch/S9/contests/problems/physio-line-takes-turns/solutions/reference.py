import sys


def total_finish(a, b):
    # Return the smallest sum of finishing minutes, or -1.
    if abs(len(a) - len(b)) > 1:
        return -1
    first, second = sorted(a), sorted(b)
    if (len(second), sum(first)) > (len(first), sum(second)):
        first, second = second, first
    clock = total = 0
    for i in range(len(first) + len(second)):
        x = first[i // 2] if i % 2 == 0 else second[i // 2]
        clock += x
        total += clock  # viz: treat
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(total_finish(data[2:2 + n], data[2 + n:]))


main()
