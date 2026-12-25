import sys


def main():
    n, k, d = map(int, sys.stdin.read().split())
    left = n
    walked = 0
    while left > 0:
        left -= min(k, left)
        walked += d
        if left > 0:
            walked += d
    print(walked)


main()
