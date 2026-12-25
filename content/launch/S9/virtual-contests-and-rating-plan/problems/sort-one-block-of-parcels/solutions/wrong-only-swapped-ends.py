import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    total = 1
    seen = [0] * 0
    import bisect
    for x in a:
        total += len(seen) - bisect.bisect_right(seen, x)
        bisect.insort(seen, x)
    print(total)


main()
