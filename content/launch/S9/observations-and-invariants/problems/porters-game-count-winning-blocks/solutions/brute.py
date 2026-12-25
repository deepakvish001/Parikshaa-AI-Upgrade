import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    n = len(a)
    wins = 0
    for left in range(n):
        for right in range(left, n):
            total = 0
            for i in range(left, right + 1):
                total += a[i] * (right - i)
            if total % 2 == 1:
                wins += 1
    print(wins)


main()
