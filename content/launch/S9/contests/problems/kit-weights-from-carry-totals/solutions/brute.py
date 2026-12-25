import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, b = data[0], data[1], data[2:]
    for total in range(1, sum(b) + 1):
        a = [total - (x - c) for x in b]
        if min(a) >= 1 and sum(a) == total:
            print(*a)
            return
    print(-1)


main()
