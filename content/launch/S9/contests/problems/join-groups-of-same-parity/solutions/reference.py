import sys


def winner(a):
    odd = sum(x % 2 for x in a)
    even = len(a) - odd
    left = odd % 2  # viz: odd
    if even + odd // 2 > 0:
        left += 1  # viz: even
    moves = len(a) - left
    return "Aman" if moves % 2 == 1 else "Meher"


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        print(winner([int(x) for x in data[at + 1:at + 1 + n]]))
        at += 1 + n


main()
