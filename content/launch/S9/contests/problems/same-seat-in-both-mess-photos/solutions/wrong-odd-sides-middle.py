import sys


def same_seats(r, c):
    a, b = r - 1, c - 1
    while b:
        a, b = b, a % b  # viz: step
    # One line of seats: both photos are the same.
    if r == 1 or c == 1:
        return r * c
    if r == c:
        return r
    return 3 if r % 2 and c % 2 else 2


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(same_seats(data[2 * k + 1], data[2 * k + 2]))


main()
