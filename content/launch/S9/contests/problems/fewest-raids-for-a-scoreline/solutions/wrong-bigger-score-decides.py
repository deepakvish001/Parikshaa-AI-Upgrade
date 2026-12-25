import sys


def min_raids(x, y, k):
    a = (x + k - 1) // k  # viz: ours
    b = (y + k - 1) // k  # viz: theirs
    return max(0, 2 * max(a, b) - (1 if x > y else 0))


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        x, y, k = map(int, data[1 + 3 * i:4 + 3 * i])
        print(min_raids(x, y, k))


main()
