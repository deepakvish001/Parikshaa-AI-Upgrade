import sys


def seat_plan(n, k, p):
    # Return a string of n characters '0'/'1' with k ones and p neighbour pairs, or "-1".
    if k == 0:
        return "0" * n if p == 0 else "-1"
    if p > k - 1 or k + (k - p - 1) > n:
        return "-1"
    block = "1" * (p + 1)  # viz: block
    singles = "01" * (k - p - 1)  # viz: singles
    seats = block + singles  # viz: join
    return seats + "0" * (n - len(seats))  # viz: pad


def main():
    n, k, p = map(int, sys.stdin.read().split())
    print(seat_plan(n, k, p))


main()
