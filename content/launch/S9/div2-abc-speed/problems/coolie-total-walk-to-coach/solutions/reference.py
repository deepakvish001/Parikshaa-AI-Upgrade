import sys


def walked_metres(n, k, d):
    # n bags, at most k in one trip, coach d metres away. Return the total metres.
    trips = (n + k - 1) // k  # viz: trips
    forward = trips * d  # viz: go
    back = (trips - 1) * d  # viz: back
    return forward + back  # viz: total


def main():
    n, k, d = map(int, sys.stdin.read().split())
    print(walked_metres(n, k, d))


main()
