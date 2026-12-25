import sys


def shared_length(parcels, k):
    # parcels[i] = (firm, l, r). Return the length under at least k different firms.
    events = []
    firm, start, end = 0, 0, 0
    for f, l, r in sorted(parcels, key=lambda p: p[1]) + [(0, 0, 0)]:
        if f != firm or l > end:
            if firm:
                events.append((start, 1))
                events.append((end, -1))
            firm, start, end = f, l, r
        else:
            end = max(end, r)
    events.sort()
    present, last, total = 0, 0, 0
    for i, (at, change) in enumerate(events):
        if present >= k:
            total += at - last
        present += change  # viz: step
        last = at
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parcels = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(n)]
    print(shared_length(parcels, k))


main()
