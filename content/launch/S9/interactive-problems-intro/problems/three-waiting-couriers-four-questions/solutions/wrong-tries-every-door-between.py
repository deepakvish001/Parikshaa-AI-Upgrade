import sys


asked = 0
N = 0
DOORS = ()


def nearest(x):
    # Distance from door x to the closest courier. At most 4 calls.
    global asked
    asked += 1  # viz: ask
    if asked > 4 or not 1 <= x <= N:
        print("Too many questions")
        sys.exit(0)
    return min(abs(x - d) for d in DOORS)


def find_couriers(n):
    # Return the three doors in increasing order.
    a = 1 + nearest(1)
    c = n - nearest(n)
    mid = (a + c) // 2
    d = nearest(mid)
    fits = [x for x in (mid - d, mid + d) if a < x < c]
    for door in range(a + 1, c):
        if abs(door - mid) == d and door not in fits:
            fits.append(door)
    if d == 0:
        b = mid
    elif mid - d > a and (mid + d >= c or nearest(mid - d) == 0):
        b = mid - d
    else:
        b = mid + d
    return a, b, c


def main():
    global N, DOORS
    N, x, y, z = map(int, sys.stdin.read().split())
    DOORS = (x, y, z)
    print(*find_couriers(N))


main()
