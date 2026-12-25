import sys


def count_settings(n, s, t, a, b):
    mask = (1 << 30) - 1
    half = n // 2
    front = [s]
    for i in range(half):
        front = [(x + a[i]) & mask for x in front] + [x ^ b[i] for x in front]
    back = [t]
    for i in range(n - 1, half - 1, -1):
        back = [(y - a[i]) & mask for y in back] + [y ^ b[i] for y in back]  # viz: undo
    seen = {}
    for x in front:
        seen[x] = seen.get(x, 0) + 1
    total = 0
    for y in back:
        total += seen.get(y, 0)  # viz: meet
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, t = data[0], data[1], data[2]
    print(count_settings(n, s, t, data[3:3 + n], data[3 + n:]))


main()
