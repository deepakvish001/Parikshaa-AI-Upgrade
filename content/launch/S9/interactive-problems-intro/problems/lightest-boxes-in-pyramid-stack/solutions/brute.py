import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    weights = sorted(int(x) for x in data[2:])
    print(*weights[:k])


main()
