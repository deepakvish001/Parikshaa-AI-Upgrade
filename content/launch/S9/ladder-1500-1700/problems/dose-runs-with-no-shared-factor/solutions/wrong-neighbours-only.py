import sys


def main():
    from math import gcd
    d = list(map(int, sys.stdin.read().split()))
    a = d[1:]
    total, start = 0, 0
    for i in range(len(a)):
        if i and gcd(a[i], a[i - 1]) > 1:
            start = i
        total += i - start + 1
    print(total)


main()
