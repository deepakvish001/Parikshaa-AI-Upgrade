import sys


def main():
    from math import gcd
    data = sys.stdin.read().split()
    k = int(data[1])
    a = [int(x) for x in data[2:]]
    tally = {}
    for j in range(len(a)):
        for i in range(j):
            g = gcd(a[i], a[j])
            tally[g] = tally.get(g, 0) + 1
    total = 0
    for g in sorted(tally, reverse=True):
        take = min(k, tally[g])
        total += take * g
        k -= take
    print(total)


main()
