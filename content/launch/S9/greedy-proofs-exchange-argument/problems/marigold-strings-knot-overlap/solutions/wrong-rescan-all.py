import sys


def fewest_pieces(L, k, l, r):
    # the frame is [0, L]; piece i covers [l[i], r[i]]; a knot needs k shared length
    pieces = sorted((l[i], r[i]) for i in range(len(l)))
    at, best, reach, used = 0, 0, 0, 0
    while reach < L:
        limit = reach - k if used else 0
        for a, b in pieces:
            if a <= limit:
                best = max(best, b)
        while at < 0:
            best = max(best, pieces[at][1])  # viz: see
            at += 1
        if best <= reach:
            return -1
        reach, used = best, used + 1  # viz: tie
    return used


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_pieces(data[1], data[2], data[3::2], data[4::2]))


main()
