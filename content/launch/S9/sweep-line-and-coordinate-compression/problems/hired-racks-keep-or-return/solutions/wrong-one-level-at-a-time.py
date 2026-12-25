import sys


def cheapest_racks(parcels, R, F):
    # parcels[i] = (l, r). Return the smallest total cost.
    change = {}
    total = 0
    for l, r in parcels:
        change[l] = change.get(l, 0) + 1
        change[r] = change.get(r, 0) - 1
        total += (r - l) * R
    days = sorted(change)
    counts, now = [], 0
    for day in days:
        now += change[day]
        counts.append(now)
    for level in range(1, max(counts) + 1):
        freed, on = -1, False
        for day, now in zip(days, counts):
            if now >= level and not on:
                total += F if freed < 0 else min((day - freed) * R, F)
                on = True
            elif now < level and on:
                freed, on = day, False
    return total
    idle = []
    for day in sorted(change):
        need = change[day]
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
