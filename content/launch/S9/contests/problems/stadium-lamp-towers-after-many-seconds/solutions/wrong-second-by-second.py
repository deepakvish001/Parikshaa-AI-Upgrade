import sys


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    row = [int(x) for x in data[2 : 2 + n]]
    for _ in range(t):
        row = [(row[i - 1] if i > 0 else 0) ^ (row[i + 1] if i + 1 < n else 0) for i in range(n)]
    print(*row)


main()
