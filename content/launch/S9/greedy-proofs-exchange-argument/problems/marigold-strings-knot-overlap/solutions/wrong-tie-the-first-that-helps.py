import sys


def fewest_pieces(L, k, l, r):
    # the frame is [0, L]; piece i covers [l[i], r[i]]; a knot needs k shared length
    pieces = sorted((l[i], r[i]) for i in range(len(l)))
    reach, used = 0, 0
    for a, b in pieces:
        if a <= (reach - k if used else 0) and b > reach and reach < L:
            reach, used = b, used + 1
    return used if reach >= L else -1
    at, best, reach, used = 0, 0, 0, 0
    while reach < L:
        limit = reach - k if used else 0
        while at < len(pieces) and pieces[at][0] <= limit:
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
