import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * j]) - 1, int(data[3 + 2 * j]) - 1) for j in range(m)]
    best = 0
    for mask in range(1 << m):
        odd = [0] * n
        for j in range(m):
            odd[pairs[j][mask >> j & 1]] ^= 1
        best = max(best, odd.count(0))
    print(best)


main()
