import sys


def main():
    data = sys.stdin.read().split()
    f = [int(x) for x in data[1:]]
    total = 0
    for l in range(len(f)):
        v = 0
        for r in range(l, len(f)):
            v ^= f[r]
            total += v * v
    print(total % 1000000007)


main()
