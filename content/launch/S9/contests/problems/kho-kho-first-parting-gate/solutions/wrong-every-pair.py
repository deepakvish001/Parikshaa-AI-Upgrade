import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            for g in range(30):
                if (a[i] >> g) % 2 != (a[j] >> g) % 2:
                    total += 2 ** g
                    break
    print(total)


main()
