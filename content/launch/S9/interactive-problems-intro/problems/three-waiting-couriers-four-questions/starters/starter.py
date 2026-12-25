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
    # TODO: your code here
    return 0, 0, 0


def main():
    global N, DOORS
    N, x, y, z = map(int, sys.stdin.read().split())
    DOORS = (x, y, z)
    # call find_couriers(N) and print
    pass


main()
