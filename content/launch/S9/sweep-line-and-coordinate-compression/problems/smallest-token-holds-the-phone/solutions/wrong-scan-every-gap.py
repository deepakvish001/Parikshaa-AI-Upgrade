import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [(data[i], data[i + 1]) for i in range(1, len(data), 2)]
    cuts = sorted({x for v in visits for x in v})
    held = [0] * len(visits)
    for a, b in zip(cuts, cuts[1:]):
        for i, (l, r) in enumerate(visits):
            if l <= a and b <= r:
                held[i] += b - a
                break
    print(*held)


main()
