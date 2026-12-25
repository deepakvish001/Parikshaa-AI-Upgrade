import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[1])
    a = [int(x) for x in data[2:]]
    key, best = 0, -1
    for x in range(m + 1):
        total = 0
        for v in a:
            total += v ^ x
        if total > best:
            key, best = x, total
    print(key, best)


main()
