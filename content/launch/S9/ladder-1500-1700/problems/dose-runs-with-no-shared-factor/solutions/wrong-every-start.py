import sys


def main():
    import math
    d = list(map(int, sys.stdin.read().split()))
    a = d[1:]
    total = 0
    for i in range(len(a)):
        used = 1
        for j in range(i, len(a)):
            if math.gcd(a[j], used) != 1:
                break
            used *= a[j]
            total += 1
    print(total)


main()
