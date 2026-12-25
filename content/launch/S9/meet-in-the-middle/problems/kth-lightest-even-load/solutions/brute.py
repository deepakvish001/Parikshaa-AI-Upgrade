import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    w = data[2:]
    loads = []
    for mask in range(1 << n):
        total = 0
        used = 0
        for i in range(n):
            if mask >> i & 1:
                total += w[i]
                used += 1
        if used % 2 == 0:
            loads.append(total)
    loads.sort()
    print(loads[k - 1])


main()
