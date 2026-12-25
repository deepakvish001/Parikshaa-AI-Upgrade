import sys


def main():
    n, k, s = map(int, sys.stdin.read().split())
    total = 0

    def seat(last, seated, ways, has):
        nonlocal total
        if seated == k:
            if has:
                total += ways * (n - last)
            return
        for square in range(last + 1, n + 1):
            seat(square, seated + 1, ways * (square - last - 1), has or square == s)

    seat(0, 0, 1, False)
    print(total % 1000000007)


main()
