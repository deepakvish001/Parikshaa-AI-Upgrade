import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    v, l = d[1:n + 1], d[n + 1:]
    total = 0
    for i in range(n):
        for j in range(i):
            if v[i] != v[j] and l[i] != l[j]:
                total += 1
    print(total)


main()
