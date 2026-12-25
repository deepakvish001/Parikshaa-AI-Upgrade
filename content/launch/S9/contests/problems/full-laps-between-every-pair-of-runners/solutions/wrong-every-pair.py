import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    d = data[2:]
    total = 0
    for i in range(n):
        for j in range(i):
            total += abs(d[i] - d[j]) // L
    print(total)


main()
