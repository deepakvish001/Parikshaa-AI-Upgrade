import sys


def main():
    data = sys.stdin.read().split()
    n, y, k = int(data[0]), int(data[1]), int(data[2])
    badges = [int(x) for x in data[3:3 + n]]
    badges.sort(key=lambda b: b ^ y)
    print(badges[k - 1])


main()
