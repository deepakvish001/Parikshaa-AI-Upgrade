import sys


def total_odd(n, g):
    size = max(g) + 1
    last = [0] * size
    is_odd = [0] * size
    odd = [0] * size
    for i in range(1, n + 1):
        x = g[i - 1]
        if is_odd[x]:
            odd[x] += i - last[x]
        is_odd[x] ^= 1
        last[x] = i  # viz: card
    total = 0
    for x in range(1, size):
        if is_odd[x]:
            odd[x] += n + 1 - last[x]
        total += odd[x] * max(0, n - odd[x])
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(total_odd(d[0], d[1:]))


main()
