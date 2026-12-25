import sys


def total_stock(n, seen):
    # seen[i] is the entry after scan i+1, or -1. Return the largest sum, or -1.
    top = [0] * (n + 1)
    for i in range(1, n + 1):
        ceiling = top[i - 1] + 1
        if seen[i - 1] != -1:
            ceiling = min(ceiling, seen[i - 1])
        top[i] = ceiling  # viz: left
    for i in range(n - 1, 0, -1):
        top[i] = min(top[i], top[i + 1] + 1)  # viz: right
    for i in range(1, n + 1):
        if abs(top[i] - top[i - 1]) != 1 or seen[i - 1] not in (-1, top[i]):
            return -1
    return sum(top)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seen = [int(x) for x in data[1:]]
    print(total_stock(n, seen))


main()
