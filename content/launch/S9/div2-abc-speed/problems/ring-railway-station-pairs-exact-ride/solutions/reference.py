import sys


def exact_ride_pairs(n, d, gap):
    # gap[i] is the track after station i + 1. Return the number of pairs.
    total = sum(gap)
    if 2 * d > total:
        return 0
    places = []
    at = 0
    for step in gap:
        places.append(at)
        at += step
    present = set(places)
    count = 0
    for i, p in enumerate(places):
        if (p + d) % total in present:  # viz: look
            count += 1
    if 2 * d == total:
        count //= 2
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(exact_ride_pairs(n, d, data[2:]))


main()
