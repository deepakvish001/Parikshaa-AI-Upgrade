import sys


def fewest_moves(s, t):
    total = 0
    for side in (0, 1):
        a = [i for i in range(side, len(s), 2) if s[i] != "."]
        b = [i for i in range(side, len(t), 2) if t[i] != "."]
        if len(a) != len(b):
            return -1
        def partner(rank):
            seen = 0
            for x in range(side, len(t), 2):
                if t[x] != ".":
                    if seen == rank:
                        return x
                    seen += 1
        for i, j in ((a[r], partner(r)) for r in range(len(a))):
            if s[i] != t[j]:
                return -1
            total += abs(i - j) // 2  # viz: pair
    return total


def main():
    data = sys.stdin.read().split()
    print(fewest_moves(data[0], data[1]))


main()
