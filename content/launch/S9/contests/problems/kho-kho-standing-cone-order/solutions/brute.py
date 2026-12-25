import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    standing = set()
    for i in range(n):
        for x in range(data[2 + 2 * i], data[3 + 2 * i] + 1):
            standing ^= {x}
    order = sorted(standing)
    print(*[order[k - 1] if k <= len(order) else -1 for k in data[2 + 2 * n:]])


main()
