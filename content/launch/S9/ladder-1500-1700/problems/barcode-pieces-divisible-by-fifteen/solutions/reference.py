import sys


def count_pieces(s):
    seen = [1, 0, 0]
    r = 0
    total = 0
    for ch in s:
        r = (r + int(ch)) % 3
        if ch == "0" or ch == "5":
            total += seen[r]
        seen[r] += 1  # viz: digit
    return total


def main():
    print(count_pieces(sys.stdin.read().strip()))


main()
