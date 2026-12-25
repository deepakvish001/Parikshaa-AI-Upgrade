import sys


asked = 0
N = P = LIMIT = 0


def weigh(a, b, m):
    # 1 if parcels a..a+m-1 are heavier than b..b+m-1, -1 if lighter, 0 if equal.
    global asked
    asked += 1
    if asked > LIMIT:
        print("Too many weighings")
        sys.exit(0)
    if m < 1 or min(a, b) < 1 or max(a, b) + m - 1 > N or abs(a - b) < m:
        print("Bad weighing")
        sys.exit(0)
    if a <= P < a + m:
        return 1
    if b <= P < b + m:
        return -1
    return 0


def heavy_parcel(n):
    # Return the number of the heavy parcel, or 0 if there is none.
    # TODO: your code here
    return 0


def main():
    global N, P, LIMIT
    N, P = map(int, sys.stdin.read().split())
    power = 1
    while power < N + 1:
        power *= 3
        LIMIT += 1
    # call heavy_parcel(N) and print
    pass


main()
