import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, gap = data[0], data[1], data[2:]
    total = sum(gap)
    count = 0
    for x in range(n):
        way = 0
        for y in range(x + 1, n):
            way += gap[y - 1]
            if min(way, total - way) == d:
                count += 1
    print(count)


main()
