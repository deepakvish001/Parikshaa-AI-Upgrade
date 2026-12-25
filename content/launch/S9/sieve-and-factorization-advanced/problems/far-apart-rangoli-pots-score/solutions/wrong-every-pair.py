import sys


def main():
    from math import gcd
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    best = 0
    for j in range(len(a)):
        for i in range(j):
            best = max(best, gcd(a[i], a[j]) * (j - i))
    print(best)


main()
