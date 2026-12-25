import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, R, F = data[:3]
    parcels = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    days = sorted({d for p in parcels for d in p})
    cost = [0] + [10 ** 30] * n
    for day, after in zip(days, days[1:]):
        used = sum(1 for l, r in parcels if l <= day < r)
        new = [10 ** 30] * (n + 1)
        for held in range(used, n + 1):
            new[held] = min(cost[before] + F * max(0, held - before) for before in range(n + 1)) + R * held * (after - day)
        cost = new
    print(min(cost))


main()
