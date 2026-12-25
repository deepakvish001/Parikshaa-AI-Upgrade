import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    print(*[i % k + 1 for i in range(n)])


main()
