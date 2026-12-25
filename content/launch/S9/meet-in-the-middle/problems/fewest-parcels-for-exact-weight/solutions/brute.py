import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    w = data[2:]
    best = -1
    for mask in range(1 << n):
        total = 0
        used = 0
        for i in range(n):
            if mask >> i & 1:
                total += w[i]
                used += 1
        if total == t and (best < 0 or used < best):
            best = used
    print(best)


main()
