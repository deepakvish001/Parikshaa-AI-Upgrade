import sys
import math


def lcm_of(values):
    out = 1
    for v in values:
        out = out * v // math.gcd(out, v)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = data[1:]
    full = lcm_of(a)
    best, pick = 0, 0
    for i in range(len(a)):
        value = full // lcm_of(a[:i] + a[i + 1:])
        if value > best:
            best, pick = value, i + 1
    print(pick, best)


main()
