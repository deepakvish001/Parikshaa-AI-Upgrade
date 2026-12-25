import sys


def coach_count(L, R, c):
    # c is 'R', 'G' or 'B'. Return how many of coaches L..R have colour c.
    want = "RGB".index(c)

    def upto(m):
        total = m // 3
        for p in range(m - m % 3, m):
            digits = 0
            while p:
                digits, p = digits + p % 3, p // 3  # viz: digit
            total += digits % 3 == want
        return total

    size = R - L + 1
    total = size // 3
    for p in range(L - 1, L - 1 + size % 3):
        digits = 0
        while p:
            digits, p = digits + p % 3, p // 3
        total += digits % 3 == want
    return total


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        print(coach_count(int(data[1 + 3 * k]), int(data[2 + 3 * k]), data[3 + 3 * k]))


main()
