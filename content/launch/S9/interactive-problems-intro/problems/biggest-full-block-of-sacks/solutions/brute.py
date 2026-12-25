import sys


def main():
    data = sys.stdin.read().split()
    R = int(data[0])
    best, rows = 0, 0
    for r in range(1, R + 1):
        length = int(data[1 + r])
        if r * length > best:
            best, rows = r * length, r
    print(best, rows)


main()
