import sys


def first_together(s1, p1, s2, p2):
    # Return the first minute at which both arrive, or -1.
    start = max(s1, s2)
    minute = s1 + (start - s1 + p1 - 1) // p1 * p1
    for minute in range(start, start + p1 * p2 + 1):
        if (minute - s1) % p1 == 0 and (minute - s2) % p2 == 0:
            return minute
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(first_together(*data[1 + 4 * i: 5 + 4 * i]))


main()
