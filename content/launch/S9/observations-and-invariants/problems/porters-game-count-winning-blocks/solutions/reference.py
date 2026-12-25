import sys


def count_wins(a):
    # Return the number of blocks on which the first player wins.
    par = [0, 0]
    seen = [[1, 0], [1, 0]]
    wins = 0
    for r, x in enumerate(a, 1):
        par[r % 2] ^= x % 2
        other = 1 - r % 2
        match = seen[other][par[other] ^ 1]
        wins += match  # viz: post
        seen[0][par[0]] += 1
        seen[1][par[1]] += 1
    return wins


def main():
    data = sys.stdin.read().split()
    print(count_wins([int(x) for x in data[1:]]))


main()
