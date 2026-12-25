import sys


def main():
    data = sys.stdin.read().split()
    marks = [bin(int(x)).count("1") for x in data[1:]]
    ways = 0
    for i, p in enumerate(marks):
        for q, count in ((p - 1, p), (p - 2, p * (p - 1) // 2)):
            if q < 0:
                continue
            x = q % 3
            for j, other in enumerate(marks):
                if j != i:
                    x ^= other % 3
            if x == 0:
                ways += count
    print(ways)


main()
