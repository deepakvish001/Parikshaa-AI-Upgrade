import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    x = data[2:]
    out = []
    for i in range(n):
        free, end = x[i], x[i] + w
        seen = 0
        for start in sorted(x[i + 1:i + 3]):
            if start + w <= free or start >= end:
                continue
            if start > free:
                seen += start - free
            free = start + w
        out.append(seen + max(0, end - free))
    print(*out)


main()
