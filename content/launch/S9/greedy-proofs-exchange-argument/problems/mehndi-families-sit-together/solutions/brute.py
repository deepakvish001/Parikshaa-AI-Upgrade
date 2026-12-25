import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    guests = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]
    best = None

    def go(left, open_family, closed, now, total):
        nonlocal best
        if not left:
            best = total if best is None else min(best, total)
            return
        inside = [i for i in left if guests[i][0] == open_family]
        for i in inside or left:
            f, t, w = guests[i]
            go([j for j in left if j != i], f, closed, now + t, total + w * (now + t))

    go(list(range(len(guests))), 0, set(), 0, 0)
    print(best)


main()
