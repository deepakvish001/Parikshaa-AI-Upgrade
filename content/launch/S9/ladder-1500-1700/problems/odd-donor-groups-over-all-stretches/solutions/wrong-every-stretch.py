import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    g = d[1:]
    total = 0
    for i in range(len(g)):
        left = set()
        for x in g[i:]:
            left ^= {x}
            total += len(left)
    print(total)


main()
