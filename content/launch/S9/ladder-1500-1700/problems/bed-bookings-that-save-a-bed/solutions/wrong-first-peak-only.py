import sys


def saving_bookings(n, l, r):
    # Booking i runs from l[i] up to r[i]. Return (beds, bookings_that_help).
    events = sorted([(x, 1) for x in l] + [(x, -1) for x in r])
    cur = peak = 0
    first = last = 0
    for k, (time, change) in enumerate(events):
        cur += change  # viz: sweep
        if cur > peak:
            peak = cur
            first = time
        elif change < 0 and cur == peak - 1 and last <= first:
            last = time
    helpful = 0
    for i in range(n):
        if l[i] <= first and r[i] >= last:
            helpful += 1
    return peak, helpful


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    l = data[1:2 * n + 1:2]
    r = data[2:2 * n + 2:2]
    print(*saving_bookings(n, l, r))


main()
