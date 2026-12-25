import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        x, n = data[1 + 2 * k], data[2 + 2 * k]
        for i in range(1, n + 1):
            x = x + i * i if x % 2 == 0 else x - i * i
        print(x)


main()
