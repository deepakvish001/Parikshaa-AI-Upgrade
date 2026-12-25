import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    total = 0
    for value in data[2:]:
        for lap in range(m, m + 60):
            if (total + lap) % 60 == value:
                total += lap
                break
    print(total)


main()
