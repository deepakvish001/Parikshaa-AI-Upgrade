import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        r, c = data[2 * k + 1], data[2 * k + 2]
        total = 0
        for i in range(r):
            for j in range(c):
                if i * c + j + 1 == j * r + i + 1:
                    total += 1
        print(total)


main()
