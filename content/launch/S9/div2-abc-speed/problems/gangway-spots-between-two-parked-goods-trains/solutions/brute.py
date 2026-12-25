import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:]
    first = [sum(a[:i]) for i in range(1, n)]
    second = [sum(b[:i]) for i in range(1, m)]
    spots = [0] + [x for x in first if x in second]
    longest = max((y - x for x, y in zip(spots, spots[1:])), default=0)
    print(len(spots) - 1, longest)


main()
