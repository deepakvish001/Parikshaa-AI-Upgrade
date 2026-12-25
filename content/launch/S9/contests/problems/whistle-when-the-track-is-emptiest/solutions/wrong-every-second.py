import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    ranges = list(zip(data[2::2], data[3::2]))
    best, when = n + 1, 0
    for second in range(1, T + 1):
        inside = 0
        for l, r in ranges:
            if l <= second <= r:
                inside += 1
        if inside < best:
            best, when = inside, second
    print(when, best)


main()
