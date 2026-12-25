import sys


def max_swaps(p, q, a, b):
    u, v = a - p, b - p
    odd = min(v, u + 1)  # viz: odd
    if odd % 2 == 0:
        odd -= 1
    even = min(u, v + 1)  # viz: even
    even -= even % 2
    return max(0, min(u, v))


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(max_swaps(*map(int, data[1 + 4 * i:5 + 4 * i])))


main()
