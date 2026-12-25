import sys


def strip_digit(L, R):
    # Return the single digit (1..9).
    ends = (L % 9 + R % 9) % 9
    many = (R - L + 1) % 9
    rest = (ends * many % 9) // 2
    return rest if rest else 9


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        print(strip_digit(data[1 + 2 * k], data[2 + 2 * k]))  # viz: strip


main()
