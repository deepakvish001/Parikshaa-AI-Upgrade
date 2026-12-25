import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    visits = [(data[i], data[i + 1]) for i in range(1, len(data), 2)]
    cuts = sorted({x for v in visits for x in v})
    total = 0
    for a, b in zip(cuts, cuts[1:]):
        inside = 0
        for l, r in visits:
            if l <= a and b <= r:
                inside += 1
        if inside == 1:
            total += b - a
    print(total)


main()
