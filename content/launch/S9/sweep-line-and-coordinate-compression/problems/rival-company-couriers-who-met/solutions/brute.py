import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [tuple(data[i:i + 3]) for i in range(1, len(data), 3)]
    pairs = 0
    for i in range(len(visits)):
        a, b, c = visits[i]
        for l, r, d in visits[i + 1:]:
            if d != c and max(a, l) < min(b, r):
                pairs += 1
    print(pairs)


main()
