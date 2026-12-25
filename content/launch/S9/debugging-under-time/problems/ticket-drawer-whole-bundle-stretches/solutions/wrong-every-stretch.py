import sys


def main():
    data = sys.stdin.read().split()
    n, shortest, m = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    total = 0
    for i in range(n):
        s = 0
        for j in range(i, n):
            s += a[j]
            if j - i + 1 >= shortest and s % m == 0:
                total += 1
    print(total)


main()
