import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    total = 0
    for l in range(n):
        for r in range(l, n):
            s = a[l:r + 1]
            for i in range(len(s) - 2):
                d = s[i]
                s[i] -= d
                s[i + 1] -= d
                s[i + 2] -= d
            total += all(x == 0 for x in s)
    print(total)


main()
