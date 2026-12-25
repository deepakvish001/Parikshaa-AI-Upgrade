import sys


def winning_moves(n, a):
    marks = [bin(x).count("1") for x in a]
    total = 0
    for p in marks:
        total ^= p % 3  # viz: value
    if total == 0:
        return 0
    ways = 0
    for p in marks:
        want = (p % 3) ^ total
        if p >= 1 and (p - 1) % 3 == want:
            ways += p  # viz: one
        elif p >= 2 and (p - 2) % 3 == want:
            ways += p * (p - 1) // 2  # viz: two
    return ways


def main():
    data = sys.stdin.read().split()
    print(winning_moves(int(data[0]), [int(x) for x in data[1:]]))


main()
