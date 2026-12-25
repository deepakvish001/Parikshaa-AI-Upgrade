import sys


def min_effort(moves, p):
    n = len(moves)
    total = 0
    for b in range(30):
        c = sum(x >> b & 1 for x in moves)
        if c > 0:
            total += min(n - c, p)  # viz: move
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(min_effort(data[2:], data[1]))


main()
