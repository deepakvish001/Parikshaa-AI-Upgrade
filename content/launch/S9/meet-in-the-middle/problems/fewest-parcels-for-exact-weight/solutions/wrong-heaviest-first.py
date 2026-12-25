import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    left, used = data[1], 0
    for x in sorted(data[2:], reverse=True):
        if x <= left:
            left -= x
            used += 1
    print(used if left == 0 else -1)


main()
