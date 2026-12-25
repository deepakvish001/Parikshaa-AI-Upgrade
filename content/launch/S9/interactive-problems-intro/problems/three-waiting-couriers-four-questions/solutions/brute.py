import sys


def main():
    n, a, b, c = map(int, sys.stdin.read().split())
    found = [x for x in (a, b, c) if min(abs(x - y) for y in (a, b, c)) == 0]
    print(*sorted(found))


main()
