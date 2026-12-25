import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1:]
    total = 0
    for mask in range(1 << n):
        group = [h[i] for i in range(n) if mask >> i & 1]
        for i, x in enumerate(group):
            left = all(y < x for y in group[:i])
            right = all(y < x for y in group[i + 1:])
            if left or right:
                total += 1
    print(total % 998244353)


main()
