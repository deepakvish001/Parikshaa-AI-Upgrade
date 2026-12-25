import sys


def main():
    n, k, j, s = map(int, sys.stdin.read().split())
    c = n % k
    start = 0
    block = 0
    while True:
        size = c if block == j else k
        if size < k:
            print(3 * block + 1 + block * s % 3, start + 1)
            return
        start += size
        block += 1


main()
