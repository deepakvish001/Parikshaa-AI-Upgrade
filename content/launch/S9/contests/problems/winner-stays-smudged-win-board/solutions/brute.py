import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    wins = [int(x) for x in data[1:n + 1]]
    total = 0
    for order in permutations(range(n)):
        got = [0] * n
        mat = 0
        for i in range(1, n):
            if order[i] > order[mat]:
                mat = i
            got[mat] += 1
        if all(w == -1 or w == g for w, g in zip(wins, got)):
            total += 1
    print(total % 1000000007)


main()
