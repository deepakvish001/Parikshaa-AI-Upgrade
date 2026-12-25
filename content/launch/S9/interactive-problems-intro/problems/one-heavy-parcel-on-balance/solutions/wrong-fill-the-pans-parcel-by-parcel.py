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
    lo, hi = 1, n  # the suspects
    none = 1  # 1 while "no heavy parcel" is still possible
    while hi - lo + 1 + none > 1:
        total = hi - lo + 1 + none  # viz: total
        if total == 2 and none:
            other = 1 if lo > 1 else 2
            return lo if weigh(lo, other, 1) == 1 else 0
        third = 1
        while 3 * third < total:
            third *= 3
        m = (total - third + 1) // 2
        pan = 0
        for parcel in range(lo, lo + m):
            pan += 1
        result = weigh(lo, lo + pan, pan)
        if result == 1:
            hi, none = lo + m - 1, 0
        elif result == -1:
            lo, hi, none = lo + m, lo + 2 * m - 1, 0
        else:
            lo += 2 * m
    return 0 if none else lo


def main():
    global N, P, LIMIT
    N, P = map(int, sys.stdin.read().split())
    power = 1
    while power < N + 1:
        power *= 3
        LIMIT += 1
    print(heavy_parcel(N))


main()
