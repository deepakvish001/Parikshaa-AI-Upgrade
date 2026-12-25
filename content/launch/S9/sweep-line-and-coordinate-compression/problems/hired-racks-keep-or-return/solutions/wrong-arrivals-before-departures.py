import sys


def cheapest_racks(parcels, R, F):
    # parcels[i] = (l, r). Return the smallest total cost.
    change = {}
    total = 0
    for l, r in parcels:
        change[l] = change.get(l, 0) + 1
        change[r] = change.get(r, 0) - 1
        total += (r - l) * R
    idle = []
    events = sorted([(l, 0, 1) for l, r in parcels] + [(r, 1, -1) for l, r in parcels])
    for day, _, need in events:
        if need < 0:
            idle.append([day, -need])  # viz: free
        while need > 0 and idle:
            freed, count = idle[-1]
            take = min(need, count)
            total += take * min((day - freed) * R, F)  # viz: reuse
            need -= take
            idle[-1][1] -= take
            if idle[-1][1] == 0:
                idle.pop()
        if need > 0:
            total += need * F  # viz: fetch
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, R, F = data[:3]
    parcels = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(cheapest_racks(parcels, R, F))


main()
