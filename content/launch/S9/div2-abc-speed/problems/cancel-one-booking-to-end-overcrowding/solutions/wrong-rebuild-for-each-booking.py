import sys


def booking_to_cancel(n, c, frm, to, people):
    # Booking i + 1 carries people[i] from frm[i] to to[i]. Return its number, 0 or -1.
    change = [0] * (n + 1)
    for f, t, p in zip(frm, to, people):
        change[f] += p
        change[t] -= p
    load = first = last = excess = 0
    for leg in range(1, n):
        load += change[leg]  # viz: leg
        if load > c:
            first = first or leg
            last = leg
            excess = max(excess, load - c)
    if not first:
        return 0
    best = -1
    for i in range(len(people)):
        load = 0
        for leg in range(1, n):
            load += change[leg]
        if frm[i] <= first and to[i] > last and people[i] >= excess:  # viz: try
            if best == -1 or people[i] < people[best - 1]:
                best = i + 1
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[2]
    print(booking_to_cancel(n, c, data[3::3], data[4::3], data[5::3]))


main()
