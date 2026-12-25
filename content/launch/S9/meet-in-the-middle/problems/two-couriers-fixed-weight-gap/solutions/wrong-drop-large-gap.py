import sys


# for one half: difference (Bittu - Aman) -> largest total carried
def shares(items):
    table = {0: 0}
    for x in items:
        grown = dict(table)
        for gap, total in table.items():
            more = total + x
            for new in (gap - x, gap + x):
                if grown.get(new, -1) < more:
                    grown[new] = more
        table = grown
    return table


def heaviest_share(n, w, d):
    half = n // 2
    left = shares(w[:half])
    right = shares(w[half:])
    best = -1
    for gap, total in ((g, t) for g, t in left.items() if g <= d):
        other = right.get(d - gap, -1)  # viz: pair
        if other >= 0 and total + other > best:
            best = total + other
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(heaviest_share(n, data[2:], d))


main()
