import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    at = 2 + n
    for _ in range(q):
        i, v = int(data[at]), int(data[at + 1])
        at += 2
        a[i - 1] = v
        ways = 1
        for x in a:
            ways = ways * x % 1000000007
        print(ways)


main()
